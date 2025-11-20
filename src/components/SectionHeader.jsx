import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const SectionHeader = ({ title, subtitle, right }) => {
  return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "heading-lg", children: title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 7,
        columnNumber: 9
      }),
      subtitle && /* @__PURE__ */ jsxDEV("p", { className: "text-subtle mt-0.5", children: subtitle }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 8,
        columnNumber: 22
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 6,
      columnNumber: 7
    }),
    right && /* @__PURE__ */ jsxDEV("div", { className: "flex-shrink-0", children: right }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 10,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 5,
    columnNumber: 5
  });
};
var stdin_default = SectionHeader;
export {
  stdin_default as default
};
