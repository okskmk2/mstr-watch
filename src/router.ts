import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import GnbLayout from "./layouts/GnbLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import MonitorLayout from "./layouts/MonitorLayout";
import InspectorLayout from "./layouts/InspectorLayout";
import DashboardDetailPage from "./pages/dashboard/DashboardDetailPage";
import ProjectListPage from "./pages/monitor/ProjectListPage";
import UserConnectionListPage from "./pages/monitor/UserConnectionListPage";
import ObjectViewerPage from "./pages/inspector/ObjectViewerPage";
import AttributeElementsViewerPage from "./pages/inspector/AttributeElementsViewerPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: GnbLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
          {
            index: true,
            Component: DashboardDetailPage,
          },
          {
            path: ":id",
            Component: DashboardDetailPage,
          },
        ],
      },
      {
        path: "/monitor",
        Component: MonitorLayout,
        children: [
          {
            index: true,
            Component: UserConnectionListPage,
          },
          {
            path: "user-connections",
            Component: UserConnectionListPage,
          },
          {
            path: "projects",
            Component: ProjectListPage,
          },
        ],
      },
      {
        path: "/inspector",
        Component: InspectorLayout,
        children: [
          {
            index: true,
            Component: ObjectViewerPage,
          },
          {
            path: "object-viewer",
            Component: ObjectViewerPage,
          },
          {
            path: "attribute-elements-viewer",
            Component: AttributeElementsViewerPage,
          },
        ],
      },
    ],
  },
]);
