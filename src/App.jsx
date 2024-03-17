import { useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import {
  Home,
  InformationPage,
  LoginPage,
  SettingPage,
  SignUpPage,
} from "./pages";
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
      <HashRouter>
        <Routes>
          {/* <Route path='adminlogin' element={<AdminLoginPage />} />  */}
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignUpPage />} />
          <Route path="home" element={<Home />} />
          <Route
            path="information/:account_id?"
            element={<InformationPage />}
          />
          <Route path="setting" element={<SettingPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
