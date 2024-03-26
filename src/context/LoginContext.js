import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import localStorageKey from "../enumerations/localStorageKey";

const LoginContext = createContext({
  isLogin: false,
});

export const LoginContextProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem(localStorageKey.TOKEN);

  useEffect(() => {
    if (token) {
      navigate("/");
      setIsLogin(true);
    } else {
      navigate("/login");
      setIsLogin(false);
    }
  }, [navigate, token]);
  return (
    <LoginContext.Provider
      value={{
        isLogin,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
};
export const useLogin = () => {
  const IsLogin = useContext(LoginContext);
  return IsLogin;
};
