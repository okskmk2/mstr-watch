import { NavLink, Outlet } from "react-router";

export default function GnbLayout() {
  return (
    <div className="gnblayout">
      <header>
        <strong>MSTR watch</strong>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/monitor">Monitor</NavLink>
          <NavLink to="/inspector">Inspector</NavLink>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
