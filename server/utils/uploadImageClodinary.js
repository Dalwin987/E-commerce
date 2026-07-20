import { v2 as cloudinary } from "cloudinary";

// FIXED: Correct environment variable names
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImageClodinary = async (image) => {
  try {
    const buffer =
      image?.buffer || Buffer.from(await image.arrayBuffer());

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "cool" }, (error, result) => {
          if (error) return reject(error); // ✅ properly reject errors
          resolve(result);
        })
        .end(buffer);
    });

    return uploadResult;
  } catch (err) {
    console.error("Cloudinary Upload Error:", err);
    throw err;
  }
};

export default uploadImageClodinary;
