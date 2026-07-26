import { Outlet } from "react-router-dom";

export function ProfileLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  );
}
