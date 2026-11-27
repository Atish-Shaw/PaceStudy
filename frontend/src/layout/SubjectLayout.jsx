import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/navbar/DashboardNavbar";
import Background from "./background";

export default function SubjectLayout(){
    return (
    <div className="relative min-h-screen bg-[#08080A] text-white">
        {/* Background layer */}
        <div className="fixed inset-0 z-0">
        <Background />
        </div>

        {/* Page content layer */}
        <main className="relative z-10">
            <Outlet />
        </main>
        
    </div>
    )
}

