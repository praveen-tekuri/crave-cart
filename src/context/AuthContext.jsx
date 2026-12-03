import { createContext } from "react";

const AuthContext = createContext({loggedInUser: "DefaultUser" });

export default AuthContext;

