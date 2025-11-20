import { jsxDEV } from "react/jsx-dev-runtime";
import React, { createContext, useContext, useState, useEffect } from "react";
const UIContext = createContext(null);
const UIProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  const toggleSidebar = () => setSidebarCollapsed((p) => !p);
  const toggleTheme = () => setTheme((t) => t === "dark" ? "light" : "dark");
  return /* @__PURE__ */ jsxDEV(
    UIContext.Provider,
    {
      value: {
        sidebarCollapsed,
        toggleSidebar,
        theme,
        toggleTheme
      },
      children
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 21,
      columnNumber: 5
    }
  );
};
const useUI = () => useContext(UIContext);
export {
  UIProvider,
  useUI
};
