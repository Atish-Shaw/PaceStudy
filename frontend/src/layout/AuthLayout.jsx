import { Outlet } from "react-router-dom";
import AuthNavbar from "../components/navbar/AuthNavbar";
import Background from "./Background";

export default function AuthLayout() {
  return (
    <>
      <AuthNavbar />
      <Background />

      <main>
        <Outlet />
      </main>
    </>
  );
}