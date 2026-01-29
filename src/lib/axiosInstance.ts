import axios from "axios";

const projectId = import.meta.env.VITE_MSTR_PROJECTID;

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_MSTR_URL + "/MicroStrategyLibrary/",
  adapter: "fetch",
  withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
  const authtoken = localStorage.getItem("mstr-authtoken");
  if (authtoken) {
    config.headers["x-mstr-authtoken"] = authtoken;
  }
  config.headers["x-mstr-projectid"] = projectId;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if(error.response?.status === 401) {
        
    }
    return Promise.reject(error);
  }
);
