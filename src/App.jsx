import { ConfigProvider } from "antd";
import { useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages";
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
        <HashRouter>
          <Routes>
            <Route path="*" element={<Home />} />
          </Routes>
        </HashRouter>
      </ConfigProvider>
    </div>
  );
}

export default App;
