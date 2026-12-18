import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.config) {
      const { headers } = error.config;

      if (headers && typeof headers.delete === "function") {
        headers.delete("Authorization");
      } else if (headers) {
        Object.keys(headers).forEach((name) => {
          if (name.toLowerCase() === "authorization") {
            delete headers[name];
          }
        });
      }

      error.config.data = undefined;
      error.config.auth = undefined;
    }

    return Promise.reject(error);
  },
);

export default apiClient;
