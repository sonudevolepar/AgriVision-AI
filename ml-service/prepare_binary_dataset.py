from pathlib import Path
import random
import shutil

PROJECT_DIR = Path(__file__).resolve().parent.parent

PLANT_DIR = PROJECT_DIR / "dataset" / "processed" / "train"
BACKGROUND_DIR = (
    PROJECT_DIR / "dataset" / "plantvillage" /
    "Plant_leave_diseases_dataset_without_augmentation" /
    "Background_without_leaves"
)
OUTPUT_DIR = PROJECT_DIR / "dataset" / "leaf_binary"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
SAMPLE_SIZE = 1143
RANDOM_SEED = 42

random.seed(RANDOM_SEED)


def get_images(folder):
    return [
        p for p in folder.rglob("*")
        if p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS
    ]


def copy_split(images, class_name):
    random.shuffle(images)

    split_index = int(len(images) * 0.8)
    train_images = images[:split_index]
    val_images = images[split_index:]

    for split_name, split_images in [
        ("train", train_images),
        ("val", val_images)
    ]:
        destination = OUTPUT_DIR / split_name / class_name

        for image_path in split_images:
            if class_name == "leaf":
                prefix = image_path.parent.name
            else:
                prefix = "background"

            new_name = f"{prefix}__{image_path.name}"
            shutil.copy2(image_path, destination / new_name)

    print(f"{class_name}:")
    print(f"  Train: {len(train_images)}")
    print(f"  Val:   {len(val_images)}")


def main():
    for split in ["train", "val"]:
        for class_name in ["leaf", "not_leaf"]:
            folder = OUTPUT_DIR / split / class_name
            folder.mkdir(parents=True, exist_ok=True)

            if any(folder.iterdir()):
                raise RuntimeError(
                    f"{folder} is not empty. Stopping to protect existing files."
                )

    leaf_images = get_images(PLANT_DIR)
    background_images = get_images(BACKGROUND_DIR)

    print("Available leaf images:", len(leaf_images))
    print("Available background images:", len(background_images))

    if len(leaf_images) < SAMPLE_SIZE:
        raise ValueError("Not enough leaf images.")

    if len(background_images) < SAMPLE_SIZE:
        raise ValueError("Not enough background images.")

    selected_leaf = random.sample(leaf_images, SAMPLE_SIZE)
    selected_background = random.sample(
        background_images, SAMPLE_SIZE
    )

    print("\nPreparing balanced dataset...\n")

    copy_split(selected_leaf, "leaf")
    copy_split(selected_background, "not_leaf")

    print("\nDataset preparation completed successfully!")


if __name__ == "__main__":
    main()
