from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, Flatten, Dense
from tensorflow.keras.optimizers import Adam

model = Sequential([
    Conv2D(16, (3,3), activation='relu', input_shape=(224,224,3)),
    Flatten(),
    Dense(1, activation='sigmoid')
])

model.compile(optimizer=Adam(), loss='binary_crossentropy', metrics=['accuracy'])
model.save("deepfake_model.h5")

print("Model saved as deepfake_model.h5")
