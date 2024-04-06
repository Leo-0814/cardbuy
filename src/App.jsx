import { GoogleOAuthProvider } from "@react-oauth/google";
import { ConfigProvider } from "antd";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import FontSetting from "./component/FontSetting";
import { GOOGLE_CLIENT_ID } from "./config";
import { LoginContextProvider, useLogin } from "./context/LoginContext";
import { Home, Login, Order, OrderDetail, SignUp } from "./pages";
import "./plugins/i18n";

function App() {
  // const navigate = useNavigate();
  const { isLogin } = useLogin();
  const theme = require(`./theme/theme.json`);
  const setTheme = () => {
    const root = document.querySelector(":root");
    const finalTheme = Object.entries(theme);
    finalTheme.map((color) => {
      root.style.setProperty(color[0], color[1]);
      return null;
    });
  };
  useEffect(() => {
    setTheme();
  }, [theme]);

  return (
    <div className="App">
      <ConfigProvider
        theme={{
          components: {
            Steps: {
              iconSizeSM: 20,
            },
          },
        }}
      >
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
          <BrowserRouter>
            <LoginContextProvider>
              <FontSetting />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/order" element={<Order />} />
                <Route path="/order/:id" element={<OrderDetail />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </LoginContextProvider>
          </BrowserRouter>
        </GoogleOAuthProvider>
      </ConfigProvider>
    </div>
  );
}

export default App;
