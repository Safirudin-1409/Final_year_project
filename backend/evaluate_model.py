"""
Quick evaluation script - finds which food classes the model recognizes best.
Run from: c:\Project\Calorie estimation app\backend
"""
import json
import numpy as np
import tensorflow as tf
import tensorflow_datasets as tfds
from collections import defaultdict

print("Loading model...")
model = tf.keras.models.load_model('models/food_model')
print("Model loaded!\n")

# Load class names
with open('data/class_names.json') as f:
    class_names = json.load(f)['classes']

print("Loading validation dataset (this may take a minute)...")
val_ds = tfds.load("food101", split="validation", as_supervised=True)

def preprocess(image, label):
    image = tf.image.resize(image, [224, 224])
    image = tf.keras.applications.mobilenet_v2.preprocess_input(tf.cast(image, tf.float32))
    return image, label

val_ds = val_ds.map(preprocess).batch(32).prefetch(tf.data.AUTOTUNE)

print("Evaluating...\n")
correct = defaultdict(int)
total = defaultdict(int)
overall_correct = 0
overall_total = 0

for images, labels in val_ds:
    preds = model.predict(images, verbose=0)
    pred_classes = np.argmax(preds, axis=1)
    for true, pred in zip(labels.numpy(), pred_classes):
        total[true] += 1
        overall_total += 1
        if true == pred:
            correct[true] += 1
            overall_correct += 1

# Overall accuracy
print(f"{'='*50}")
print(f"  Overall Accuracy: {overall_correct/overall_total:.1%}  ({overall_correct}/{overall_total})")
print(f"{'='*50}\n")

# Per-class accuracy
class_acc = {class_names[k]: correct[k]/total[k] for k in total}

# Top 15 best recognized
best = sorted(class_acc.items(), key=lambda x: x[1], reverse=True)[:15]
print("✅ Top 15 BEST recognized foods:")
for food, acc in best:
    bar = '█' * int(acc * 20)
    print(f"  {food:<35} {acc:>6.1%}  {bar}")

print()

# Bottom 15 worst recognized
worst = sorted(class_acc.items(), key=lambda x: x[1])[:15]
print("❌ Top 15 WORST recognized foods:")
for food, acc in worst:
    bar = '█' * int(acc * 20)
    print(f"  {food:<35} {acc:>6.1%}  {bar}")
