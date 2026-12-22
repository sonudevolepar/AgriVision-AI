const API_BASE_URL = "http://127.0.0.1:5000/api";

export const predictPlantDisease = async (imageFile) => {
  if (!imageFile) {
    throw new Error("Please select a plant leaf image.");
  }
// ffujguggj
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    const response = await fetch(
      `${API_BASE_URL}/prediction/predict`,
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || data.detail || "Disease prediction failed."
      );
    }

    return data;

  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Backend connection failed. Please check whether backend and ML service are running."
      );
    }
    // yfugukig
// jyfyufuy
    throw error;
  }
};
