import { NavLink, Outlet } from "react-router";

export default function MonitorLayout() {
  return (
    <div className="snblayout">
      <aside>
        <NavLink to="/monitor/user-connections">User connections</NavLink>
        <NavLink to="/monitor/projects">Projects</NavLink>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
