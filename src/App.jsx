import { RouterProvider } from "react-router-dom";
import router from "./routes/routes";
import UserProvider from "./context/userContext/UserProvider";

export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router}></RouterProvider>
    </UserProvider>
  );
}
