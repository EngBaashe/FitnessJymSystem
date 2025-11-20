import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const SearchBar = ({ value, onChange, placeholder }) => {
  return /* @__PURE__ */ jsxDEV("div", { className: "relative w-full", children: [
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        className: "w-full bg-neutral-950/80 border border-neutral-900 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 6,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-neutral-500", children: "\u2315" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 5,
    columnNumber: 5
  });
};
var stdin_default = SearchBar;
export {
  stdin_default as default
};
