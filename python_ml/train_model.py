import os
import numpy as np
import cv2
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Dense, Dropout, Flatten, BatchNormalization
from tensorflow.keras.optimizers import Adam
from sklearn.model_selection import train_test_split
from sklearn.utils import shuffle

IMG_SIZE = 128

REAL_DIR = "dataset/real"
FAKE_DIR = "dataset/fake"

X = []
y = []

def load_images(folder, label):
    for img in os.listdir(folder):
        path = os.path.join(folder, img)
        image = cv2.imread(path)
        if image is None:
            continue
        image = cv2.resize(image, (IMG_SIZE, IMG_SIZE))
        X.append(image)
        y.append(label)

# =======================
# LOAD DATA
# =======================
print("📥 Loading REAL images & video frames...")
load_images(REAL_DIR, 0)

print("📥 Loading FAKE images & video frames...")
load_images(FAKE_DIR, 1)

X = np.array(X, dtype="float32") / 255.0
y = np.array(y)

# Shuffle dataset
X, y = shuffle(X, y, random_state=42)

print("Total samples:", len(X))
print("REAL samples:", np.sum(y == 0))
print("FAKE samples:", np.sum(y == 1))

# =======================
# TRAIN / VALIDATION SPLIT
# =======================
X_train, X_val, y_train, y_val = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =======================
# MODEL (IMPROVED)
# =======================
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(IMG_SIZE, IMG_SIZE, 3)),
    BatchNormalization(),
    MaxPooling2D(2,2),

    Conv2D(64, (3,3), activation='relu'),
    BatchNormalization(),
    MaxPooling2D(2,2),

    Conv2D(128, (3,3), activation='relu'),
    BatchNormalization(),
    MaxPooling2D(2,2),

    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.5),
    Dense(1, activation='sigmoid')
])

model.compile(
    optimizer=Adam(learning_rate=0.0001),
    loss='binary_crossentropy',
    metrics=['accuracy']
)

model.summary()

# =======================
# TRAIN
# =======================
print("🚀 Training model on video frames + images...")
model.fit(
    X_train, y_train,
    epochs=20,
    validation_data=(X_val, y_val),
    batch_size=32
)

# =======================
# SAVE MODEL
# =======================
model.save("deepfake_model.h5")
print("✅ Model saved as deepfake_model.h5")

# =======================
# QUICK TEST
# =======================
preds = model.predict(X_val[:10])
print("🔮 Sample predictions:", preds.reshape(-1))
print("🎯 Actual labels:", y_val[:10])
