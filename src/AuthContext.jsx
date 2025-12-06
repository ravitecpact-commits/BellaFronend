import { createContext, useContext, useState } from "react";

const AuthContext = createContext({
  user: null,
  setUser: () => {},
  isPremiumUser: false,
  setIsPremiumUser: () => {}
});

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  return <AuthContext.Provider value={{user, setUser, isPremiumUser, setIsPremiumUser}}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  return useContext(AuthContext);
};

export { AuthContextProvider, useAuth };