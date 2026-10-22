export const BASE_URL = "https://money-manager-pceu.onrender.com/api/v1.0";
const CLOUDINARY_CLOUDNAME = "dadpjl4d0";

export const API_ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
  GET_USER_INFO: "/profile",
  GET_ALL_CATEGORIES: "/categories",
  ADD_CATEGORY: "/categories",
  UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
  UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUDNAME}/image/upload`
}