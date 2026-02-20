# test_model.py
import cv2
import numpy as np
from tensorflow.keras.models import load_model

# Load the trained model
model = load_model('best_model.h5')

# Emotion labels (same order as training)
emotion_labels = ['Angry', 'Disgusted', 'Fearful', 'Happy', 'Sad', 'Surprised', 'Neutral']

# Load an image
img_path = input("Enter image path: ")
image = cv2.imread(img_path)

if image is None:
    print("Error: Image not found. Check the file path.")
    exit()

# Convert to grayscale and resize to 48x48
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
face = cv2.resize(gray, (48, 48))
face = face.astype("float32") / 255.0
face = np.expand_dims(face, axis=(0, -1))

# Predict emotion
pred = model.predict(face)
emotion = emotion_labels[np.argmax(pred)]

print(f"Detected emotion: {emotion}")
