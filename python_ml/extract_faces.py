import cv2
import os

real_video_path = "dataset/realvideo"
fake_video_path = "dataset/fakevideo"

real_output = "dataset/real"
fake_output = "dataset/fake"

os.makedirs(real_output, exist_ok=True)
os.makedirs(fake_output, exist_ok=True)

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

def extract_faces(video_path, output_dir, label):
    cap = cv2.VideoCapture(video_path)
    frame_count = 0
    saved = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1
        if frame_count % 30 != 0:
            continue

        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.3, 5)

        for (x, y, w, h) in faces:
            face = frame[y:y+h, x:x+w]
            face = cv2.resize(face, (128, 128))
            filename = os.path.join(output_dir, f"{label}_{saved}.jpg")
            cv2.imwrite(filename, face)
            saved += 1

    cap.release()
    print(f"✅ Extracted {saved} faces from {video_path} → {output_dir}")

# 🔴 Extract REAL videos → REAL
for v in os.listdir(real_video_path):
    extract_faces(os.path.join(real_video_path, v), real_output, "real")

# 🔴 Extract FAKE videos → FAKE
for v in os.listdir(fake_video_path):
    extract_faces(os.path.join(fake_video_path, v), fake_output, "fake")
