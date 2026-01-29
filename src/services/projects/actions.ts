import { axiosInstance } from "../../lib/axiosInstance";

export async function getProjects() {
  const res = await axiosInstance.get("/api/projects");
  return res.data;
}
