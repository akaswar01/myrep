import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { ProjectInputPage } from "./components/ProjectInputPage";
import { DashboardPage } from "./components/DashboardPage";
import { AuditTypePage } from "./components/AuditTypePage";
import { CheckpointSectionPage } from "./components/CheckpointSectionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: ProjectInputPage },
      { path: "dashboard/:projectId", Component: DashboardPage },
      { path: "audit/:projectId/:auditId", Component: AuditTypePage },
      { path: "section/:projectId/:auditId/:sectionId", Component: CheckpointSectionPage },
    ],
  },
]);
