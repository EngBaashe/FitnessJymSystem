import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./routes/AppRouter.jsx";
import { UIProvider } from "./context/UIContext.jsx";
import "./App.css";
const App = () => {
  return /* @__PURE__ */ jsxDEV(BrowserRouter, { children: /* @__PURE__ */ jsxDEV(UIProvider, { children: /* @__PURE__ */ jsxDEV(AppRouter, {}, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 11,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 10,
    columnNumber: 7
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  });
};
var stdin_default = App;
export {
  stdin_default as default
};
