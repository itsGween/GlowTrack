import axios from "axios";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8000", // Backend Django
  headers: {
    "Content-Type": "application/json",
    "X-CSRFToken": Cookies.get("csrftoken"), //Recupere les cookies
  },
  withCredentials: true,
});

export default axiosInstance;
