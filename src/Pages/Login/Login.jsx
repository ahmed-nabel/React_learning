export default function Login() {
  const handleLogin = () => {
    localStorage.setItem("token", "my_secret_token");
    window.location.href = "/admin";
  };
  return (
    <div>
      <button onClick={handleLogin}>login</button>
    </div>
  );
}
