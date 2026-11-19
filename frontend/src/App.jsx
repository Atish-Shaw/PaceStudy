import { useEffect } from "react";
import { api } from "./services/api";

export default function App() {
  useEffect(() => {
    api("/auth/me")
      .then((data) => console.log("logged in:", data))
      .catch((err) => console.log("not logged in:", err.message));
  }, []);

  return <h1>Study Tracker</h1>;
}