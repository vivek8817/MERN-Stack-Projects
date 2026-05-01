import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
  const { user, logoutUser } = useContext(AuthContext);
const navigate = useNavigate(); // Navigate initialize kiya

  const handleLogout = async () => {
    await logoutUser(); // Context se logout function call kiya
    navigate("/login"); // Login page par bhej diya
  };


  return (
    <div>
      <h1 id="dashboard-title" class="dashboard-heading">
        Dashboard (Protected)
      </h1>
      <p id="dashboard-welcome" class="dashboard-text">
        Welcome, {user?.name}!
      </p>
      <p id="dashboard-email" class="dashboard-text">
        Your email: {user?.email}
      </p>
      <p id="dashboard-role" class="dashboard-text">
        Your role: {user?.role}
      </p>

      <button class="login-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
