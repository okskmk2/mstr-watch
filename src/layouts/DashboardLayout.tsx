import { Outlet } from "react-router";

export default function DashboardLayout() {
  return (
    <div className="snblayout">
      <aside></aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
