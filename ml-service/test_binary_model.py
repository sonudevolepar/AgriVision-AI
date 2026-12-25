from pathlib import Path
import sys
import torch
import torch.nn as nn
from PIL import Image
from torchvision import models, transforms

BASE = Path(__file__).resolve().parent
MODEL_PATH = BASE / "models" / "leaf_binary_best.pth"

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])

def main():
    if len(sys.argv) < 2:
        print('Usage: python .\\ml-service\\test_binary_model.py "image_path"')
        return

    image_path = Path(sys.argv[1])

    if not image_path.exists():
        print("Image not found:", image_path)
        return

    checkpoint = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    classes = checkpoint["class_names"]

    model = models.mobilenet_v2(weights=None)
    model.classifier[1] = nn.Linear(
        model.classifier[1].in_features,
        len(classes)
    )

    model.load_state_dict(checkpoint["model_state_dict"])
    model.to(DEVICE)
    model.eval()

    image = Image.open(image_path).convert("RGB")
    tensor = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        probabilities = torch.softmax(model(tensor), dim=1)
        confidence, prediction = probabilities.max(dim=1)

    print("\n===== AGRIVISION BINARY TEST =====")
    print("Prediction:", classes[prediction.item()])
    print(f"Confidence: {confidence.item() * 100:.2f}%")
    print("Device:", DEVICE)
    print("=================================")

if __name__ == "__main__":
    main()
