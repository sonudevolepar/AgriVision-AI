# yufyujfj
from io import BytesIO

import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image, UnidentifiedImageError
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from predict import load_model, transform


# =====================================
# 1. FASTAPI APPLICATION 
# =====================================

app = FastAPI(
    title="AgriVision AI API",
    description="AI-powered plant disease detection",
    version="2.0.0"
)


# =====================================
# 2. CORS CONFIGURATION
# =====================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# =====================================
# 3. DEVICE
# =====================================

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)


# =====================================
# 4. LOAD DISEASE MODEL
# =====================================

model, class_names = load_model()

print("Disease Model Loaded!")
print("Disease Classes:", len(class_names))


# =====================================
# 5. LOAD BINARY LEAF MODEL
# =====================================

BASE_DIR = __import__("pathlib").Path(__file__).resolve().parent

BINARY_MODEL_PATH = (
    BASE_DIR / "models" / "leaf_binary_best.pth"
)

binary_checkpoint = torch.load(
    BINARY_MODEL_PATH,
    map_location=DEVICE,
    weights_only=True
)

binary_model = models.mobilenet_v2(weights=None)

binary_model.classifier[1] = nn.Linear(
    binary_model.last_channel,
    2
)

binary_model.load_state_dict(binary_checkpoint["model_state_dict"])
binary_model = binary_model.to(DEVICE)
binary_model.eval()

binary_class_names = ["leaf", "not_leaf"]

binary_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

print("Binary Leaf Model Loaded!")


# =====================================
# 6. HOME ROUTE
# =====================================

@app.get("/")
def home():

    return {
        "message": "Welcome to AgriVision AI API",
        "status": "Running",
        "model": "MobileNetV2",
        "binary_model": "Leaf Detection",
        "device": str(DEVICE),
        "total_classes": len(class_names)
    }


# =====================================
# 7. HEALTH CHECK
# =====================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "disease_model_loaded": model is not None,
        "binary_model_loaded": binary_model is not None,
        "device": str(DEVICE)
    }


# =====================================
# 8. DISEASE PREDICTION
# =====================================

@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):

    if file.content_type not in [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "image/webp"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty."
        )

    if len(image_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="Image size must be less than 10 MB."
        )

    try:
        image = Image.open(
            BytesIO(image_bytes)
        ).convert("RGB")

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Unable to read image file."
        )

    # =================================
    # FIRST: CHECK WHETHER IMAGE IS LEAF
    # =================================

    binary_tensor = binary_transform(image).unsqueeze(0)
    binary_tensor = binary_tensor.to(DEVICE)

    with torch.no_grad():

        binary_outputs = binary_model(binary_tensor)

        binary_probabilities = torch.softmax(
            binary_outputs,
            dim=1
        )

        binary_confidence, binary_prediction = torch.max(
            binary_probabilities,
            dim=1
        )

    binary_class = binary_class_names[
        binary_prediction.item()
    ]

    leaf_confidence = round(
        binary_confidence.item() * 100,
        2
    )

    # Reject non-leaf images
    if binary_class == "not_leaf":

        return {
            "success": False,
            "is_leaf": False,
            "leaf_confidence": leaf_confidence,
            "predicted_disease": None,
            "confidence": 0,
            "device": str(DEVICE),
            "message": "Please upload a clear plant leaf image."
        }

    # =================================
    # SECOND: RUN DISEASE MODEL
    # =================================

    image_tensor = transform(image).unsqueeze(0)
    image_tensor = image_tensor.to(DEVICE)

    model.eval()

    with torch.no_grad():

        outputs = model(image_tensor)

        probabilities = torch.softmax(
            outputs,
            dim=1
        )

        confidence, predicted_class = torch.max(
            probabilities,
            dim=1
        )

    disease_name = class_names[
        predicted_class.item()
    ]

    confidence_score = round(
        confidence.item() * 100,
        2
    )

    return {
        "success": True,
        "is_leaf": True,
        "leaf_confidence": leaf_confidence,
        "predicted_disease": disease_name,
        "confidence": confidence_score,
        "device": str(DEVICE),
        "message": "Expert verification is recommended."
    }

