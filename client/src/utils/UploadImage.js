import Axios from "./Axios";
import SummaryApi from "../common/SummaryApi";

const uploadImage = async (image) => {
  try {
    const formData = new FormData();
    formData.append("image", image);

    const response = await Axios({
      ...SummaryApi.uploadImage,
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data.secure_url; // 🔥 return only URL
  } catch (error) {
    throw error;
  }
};
export default uploadImage
