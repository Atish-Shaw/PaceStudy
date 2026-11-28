import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Background from "./Background";

export default function PublicLayout() {
  return (
    <>

      <Navbar />
      <Background />

      <main>
        <Outlet />
      </main>
      
    </>
  );
}
