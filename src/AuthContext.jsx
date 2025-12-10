import { createContext, useContext, useState, useEffect } from "react";
import { getLocalStorage } from "./lib/utils";

const AuthContext = createContext({
  user: null,
  setUser: () => {},
  isPremiumUser: false,
  setIsPremiumUser: () => {}
});

const AuthContextProvider = ({ children }) => {
  // Initialize user from localStorage on mount
  const [user, setUser] = useState(() => {
    try {
      const savedUser = getLocalStorage('userdata');
      return savedUser || null;
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      return null;
    }
  });
  
  const [isPremiumUser, setIsPremiumUser] = useState(false);

  // Update localStorage whenever user changes
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('userdata', JSON.stringify(user));
      } catch (error) {
        console.error('Error saving user to localStorage:', error);
      }
    } else {
      // If user is set to null, remove from localStorage
      localStorage.removeItem('userdata');
    }
  }, [user]);

  // Enhanced setUser function that also updates localStorage
  const updateUser = (userData) => {
    setUser(userData);
    if (userData) {
      try {
        localStorage.setItem('userdata', JSON.stringify(userData));
      } catch (error) {
        console.error('Error saving user to localStorage:', error);
      }
    } else {
      localStorage.removeItem('userdata');
    }
  };

  return (
    <AuthContext.Provider 
      value={{
        user, 
        setUser: updateUser, 
        isPremiumUser, 
        setIsPremiumUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  return useContext(AuthContext);
};

export { AuthContextProvider, useAuth };