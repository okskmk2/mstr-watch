import "./assets/styles/index.css";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router.ts";

if (!import.meta.env.VITE_MSTR_URL) {
  alert("VITE_MSTR_URL 환경변수 세팅이 필요합니다.");
} else if (!import.meta.env.VITE_MSTR_PROJECTID) {
  alert("VITE_MSTR_PROJECTID 환경변수 세팅이 필요합니다.");
} else {
  createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
}
