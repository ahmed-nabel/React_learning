import { useState } from "react";
import UserContext from "./userContext";

export default function UserProvider({ children }) {
  const [isLogged, setIsLogged] = useState(false);
  return (
    <UserContext.Provider value={{ isLogged, setIsLogged }}>
      {children}
    </UserContext.Provider>
  );
}
