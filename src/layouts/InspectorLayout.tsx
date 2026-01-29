import { NavLink, Outlet } from "react-router";

export default function InspectorLayout() {
  return (
    <div className="snblayout">
      <aside>
        <NavLink to="/inspector/object-viewer">Object viewer</NavLink>
        <NavLink to="/inspector/attribute-elements-viewer">Attribute elements viewer</NavLink>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
