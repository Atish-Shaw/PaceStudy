import { Outlet } from "react-router-dom";
import AuthNavbar from "../components/navbar/AuthNavbar";

export default function AuthLayout() {
  return (
    <>
      <AuthNavbar />
      
      <main>
        <Outlet />
      </main>
    </>
  );
}