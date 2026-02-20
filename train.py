# train.py
import numpy as np
import pandas as pd
from tensorflow.keras.utils import to_categorical
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras import layers, models
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
from tensorflow.keras.optimizers import Adam

# Map numeric labels to emotions
emotion_map = {0:'Angry', 1:'Disgusted', 2:'Fearful', 3:'Happy', 4:'Sad', 5:'Surprised', 6:'Neutral'}

# Load FER2013 dataset
df = pd.read_csv('data/fer2013.csv')
pixels = df['pixels'].tolist()
faces = np.asarray([np.fromstring(p, sep=' ', dtype=np.uint8).reshape(48,48) for p in pixels])
faces = faces.astype('float32') / 255.0
faces = np.expand_dims(faces, -1)
emotions = df['emotion'].values
usage = df['Usage'].values

# Split dataset
x_train = faces[usage == 'Training']
y_train = emotions[usage == 'Training']
x_val = faces[usage == 'PublicTest']
y_val = emotions[usage == 'PublicTest']
x_test = faces[usage == 'PrivateTest']
y_test = emotions[usage == 'PrivateTest']

y_train = to_categorical(y_train, num_classes=7)
y_val = to_categorical(y_val, num_classes=7)
y_test = to_categorical(y_test, num_classes=7)

# Data augmentation
train_gen = ImageDataGenerator(
    rotation_range=10,
    width_shift_range=0.1,
    height_shift_range=0.1,
    zoom_range=0.1,
    horizontal_flip=True
)

# Build CNN model
def build_model(input_shape=(48,48,1), num_classes=7):
    inputs = layers.Input(shape=input_shape)
    x = layers.Conv2D(64, (3,3), padding='same', activation='relu')(inputs)
    x = layers.BatchNormalization()(x)
    x = layers.Conv2D(64, (3,3), padding='same', activation='relu')(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D(2)(x)
    x = layers.Dropout(0.25)(x)

    x = layers.Conv2D(128, (3,3), padding='same', activation='relu')(x)
    x = layers.BatchNormalization()(x)
    x = layers.Conv2D(128, (3,3), padding='same', activation='relu')(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D(2)(x)
    x = layers.Dropout(0.25)(x)

    x = layers.Conv2D(256, (3,3), padding='same', activation='relu')(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D(2)(x)
    x = layers.Dropout(0.25)(x)

    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dense(128, activation='relu')(x)
    x = layers.BatchNormalization()(x)
    x = layers.Dropout(0.5)(x)

    outputs = layers.Dense(num_classes, activation='softmax')(x)
    model = models.Model(inputs, outputs)
    return model

model = build_model()
model.compile(optimizer=Adam(1e-3), loss='categorical_crossentropy', metrics=['accuracy'])

callbacks = [
    EarlyStopping(monitor='val_loss', patience=8, restore_best_weights=True),
    ReduceLROnPlateau(monitor='val_loss', factor=0.5, patience=3),
    ModelCheckpoint('best_model.h5', monitor='val_accuracy', save_best_only=True)
]

# Train the model
batch_size = 64
history = model.fit(
    train_gen.flow(x_train, y_train, batch_size=batch_size),
    steps_per_epoch=len(x_train)//batch_size,
    epochs=50,
    validation_data=(x_val, y_val),
    callbacks=callbacks
)
