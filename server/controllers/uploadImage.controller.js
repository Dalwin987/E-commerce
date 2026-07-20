import uploadImageClodinary from "../utils/uploadImageClodinary.js";

const uploadImageController = async (request, response) => {
  try {
    if (!request.file) {
      return response.status(400).json({
        message: "No file uploaded",
        success: false,
        error: true,
      });
    }

    const uploadedImage = await uploadImageClodinary(request.file);

    return response.json({
      message: "Upload done",
      data: uploadedImage, // Cloudinary response
      success: true,
      error: false,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Upload failed",
      error: true,
      success: false,
    });
  }
};

export default uploadImageController;
