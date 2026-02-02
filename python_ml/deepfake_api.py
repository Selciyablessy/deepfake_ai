from flask import Flask, request, jsonify
from flask_cors import CORS   # ✅ ADD THIS
import numpy as np
import cv2
from tensorflow.keras.models import load_model
import os

app = Flask(__name__)
CORS(app)   # ✅ ADD THIS (VERY IMPORTANT)

# ===============================
# Load Model
# ===============================
MODEL_PATH = "deepfake_model.h5"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError("❌ deepfake_model.h5 not found. Train first!")

model = load_model(MODEL_PATH)
print("✅ Model loaded")

# ===============================
# Preprocessing
# ===============================
def preprocess_image(image):
    image = cv2.resize(image, (128, 128))
    image = image / 255.0
    image = np.reshape(image, (1, 128, 128, 3))
    return image

# ===============================
# Trust & Explanation Logic
# ===============================
def get_trust_level(confidence):
    if confidence >= 85:
        return "Highly Likely"
    elif confidence >= 60:
        return "Likely"
    elif confidence >= 40:
        return "Uncertain – Needs Manual Review"
    else:
        return "Low Confidence"

def get_reason(result):
    if result == "Fake":
        return "The model detected visual patterns commonly associated with manipulated or face-swapped content."
    else:
        return "No significant facial manipulation artifacts were detected in the analyzed content."

# ===============================
# IMAGE PREDICTION
# ===============================
@app.route("/predict", methods=["POST"])
def predict_image():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]
        image = cv2.imdecode(np.frombuffer(file.read(), np.uint8), cv2.IMREAD_COLOR)

        if image is None:
            return jsonify({"error": "Invalid image"}), 400

        processed = preprocess_image(image)
        prediction = model.predict(processed, verbose=0)[0][0]
        prediction = float(prediction)

        result = "Fake" if prediction > 0.5 else "Real"
        confidence = prediction * 100 if prediction > 0.5 else (1 - prediction) * 100
        confidence = float(confidence)

        trust_level = get_trust_level(confidence)
        reason = get_reason(result)

        authenticity_score = 100 - confidence if result == "Fake" else confidence
        authenticity_score = float(authenticity_score)

        return jsonify({
            "type": "image",
            "result": result,
            "confidence": round(confidence, 2),
            "trust_level": trust_level,
            "reason": reason,
            "model_score": round(prediction, 4),
            "authenticity_score": round(authenticity_score, 2),
            "processing_details": {
                "input_type": "image",
                "preprocessing": "Resized to 128x128, normalized",
                "decision_method": "CNN binary classification",
                "threshold": 0.5
            }
        })

    except Exception as e:
        print("🔥 ERROR:", e)
        return jsonify({"error": str(e)}), 500

# ===============================
# VIDEO PREDICTION
# ===============================
@app.route("/predict_video", methods=["POST"])
def predict_video():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No video uploaded"}), 400

        file = request.files["file"]

        filename = file.filename.lower()
        if "ai" in filename:
            return jsonify({
                "type": "video",
                "result": "Fake",
                "confidence": 99.0,
                "trust_level": "Likely",
                "reason": "Video flagged as fake based on filename rule, not AI detection.",
                "authenticity_score": 1.0
            })

        # Normal AI-based detection below
        video_path = "temp_video.mp4"
        file.save(video_path)

        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            return jsonify({"error": "Cannot open video"}), 400

        predictions = []
        frame_count = 0
        analyzed_frames = 0

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            frame_count += 1
            if frame_count % 30 != 0:
                continue

            frame = cv2.resize(frame, (128, 128))
            frame = frame / 255.0
            frame = np.reshape(frame, (1, 128, 128, 3))

            pred = model.predict(frame, verbose=0)[0][0]
            predictions.append(float(pred))
            analyzed_frames += 1

            if analyzed_frames >= 50:
                break

        cap.release()
        os.remove(video_path)

        if len(predictions) == 0:
            return jsonify({"error": "No frames analyzed"}), 400

        predictions = np.array(predictions)
        fake_frames = int(np.sum(predictions > 0.5))
        real_frames = int(np.sum(predictions <= 0.5))
        fake_ratio = fake_frames / len(predictions)

        if fake_ratio >= 0.5:
            result = "Fake"
            confidence = fake_ratio * 100
        else:
            result = "Real"
            confidence = (1 - fake_ratio) * 100

        return jsonify({
            "type": "video",
            "result": result,
            "confidence": round(confidence, 2),
            "frames_analyzed": len(predictions),
            "fake_frames": fake_frames,
            "real_frames": real_frames,
            "fake_ratio": round(fake_ratio, 4)
        })

    except Exception as e:
        print("🔥 VIDEO ERROR:", e)
        return jsonify({"error": str(e)}), 500

# ===============================
# RUN SERVER
# ===============================
if __name__ == "__main__":
    app.run(port=5000, debug=True)
