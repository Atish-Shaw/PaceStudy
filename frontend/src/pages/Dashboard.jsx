
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <div>
      <h1>Welcome to Dashboard!</h1>

      <p>You have successfully accessed a protected route.</p>

      <p>Logged in as: {user?.username}</p>


      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
