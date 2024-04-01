import { ConfigProvider } from "antd";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import FontSetting from "./component/FontSetting";
import { LoginContextProvider } from "./context/LoginContext";
import { Home, Login, Order, OrderDetail, SignUp } from "./pages";
import "./plugins/i18n";

function App() {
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
      </ConfigProvider>
    </div>
  );
}

export default App;
