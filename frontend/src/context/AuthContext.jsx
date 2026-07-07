import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [activeProfile, setActiveProfile] = useState(() => {
    const savedProfile = localStorage.getItem("activeProfile");
    return savedProfile ? JSON.parse(savedProfile) : null;
  });

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (activeProfile) {
      localStorage.setItem(
        "activeProfile",
        JSON.stringify(activeProfile)
      );
    } else {
      localStorage.removeItem("activeProfile");
    }
  }, [activeProfile]);

  const login = (userData, accessToken) => {
    setUser(userData);
    setToken(accessToken);

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", accessToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setActiveProfile(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("activeProfile");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        activeProfile,
        setActiveProfile,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};