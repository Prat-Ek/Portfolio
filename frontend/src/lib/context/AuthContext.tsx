import { createContext } from "react";
import type { IAuthContext } from "../types/AuthType";

const AuthContext = createContext<IAuthContext>({
  loggedInUser: undefined,
  isAvailable: undefined,
  login: async () => {},
  getLoggedInUser: async () => {},
  updateAvailability: () => {},
});

export default AuthContext;
