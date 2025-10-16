import UserContext from "@/context/userContext/userContext";
import { useContext } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();
  const { isLogged, setIsLogged } = useContext(UserContext);
  console.log("🚀 ~ Login ~  isLogged, setIsLogged :", isLogged, setIsLogged);
  const handleLogin = () => {
    localStorage.setItem("token", "my_secret_token");
    // window.location.href = "/admin";
    navigate("./admin");
    setIsLogged(true);
  };
  return (
    <div>
      <button onClick={handleLogin}>login</button>
    </div>
  );
}
