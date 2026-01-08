import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";


export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
      Cookies.remove("isAuthenticated");
      Cookies.remove("loggedInUser");
      Cookies.remove("user");
    
    navigate("/signin");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <Button variant="contained" color="error" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
