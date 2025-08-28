import axios from "axios";

const httpConnectorInstance = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Add JWT automatically if present
httpConnectorInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["X-Auth-Token"] = `${token}`;
  }
  return config;
});

export default httpConnectorInstance;
