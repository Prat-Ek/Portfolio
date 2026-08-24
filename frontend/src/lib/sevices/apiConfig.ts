
import axios from "axios";


const apiConfig = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
  timeoutErrorMessage: "Server timed out...",
  responseType: "json",
  headers: {
    "Content-Type": "application/json",
  },
});

// interceptor

apiConfig.interceptors.response.use((response) => response.data);

export default apiConfig;
