import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/navbar/DashboardNavbar";
import Background from "./background";

export default function DashboardLayout() {
  return (
    <div className="relative min-h-screen bg-[#08080A] text-white">

      {/* Background layer */}
      <div className="fixed inset-0 z-0">
        <Background />
      </div>

      {/* Navbar layer */}
      <div className="relative z-30">
        <DashboardNavbar />
      </div>

      {/* Page content layer */}
      <main className="relative z-10">
        <Outlet />
      </main>

    </div>
  );
}