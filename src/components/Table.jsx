import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const Table = ({ columns, data }) => {
  return /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-black/80 overflow-hidden app-gradient-border", children: /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxDEV("table", { className: "min-w-full text-xs", children: [
    /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { className: "bg-neutral-950/80", children: columns.map((col) => /* @__PURE__ */ jsxDEV(
      "th",
      {
        className: "px-4 py-2 text-left font-medium text-[11px] text-neutral-400 uppercase tracking-[0.12em]",
        children: col.label
      },
      col.key,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 11,
        columnNumber: 17
      }
    )) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 9,
      columnNumber: 13
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 8,
      columnNumber: 11
    }),
    /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-neutral-900", children: data.map((row) => /* @__PURE__ */ jsxDEV("tr", { className: "hover:bg-neutral-900/40 transition-colors", children: columns.map((col) => /* @__PURE__ */ jsxDEV("td", { className: "px-4 py-2 text-[11px] text-neutral-200", children: col.render ? col.render(row[col.key], row) : row[col.key] }, col.key, false, {
      fileName: "<stdin>",
      lineNumber: 24,
      columnNumber: 19
    })) }, row.id, false, {
      fileName: "<stdin>",
      lineNumber: 22,
      columnNumber: 15
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 20,
      columnNumber: 11
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 7,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 6,
    columnNumber: 7
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 5,
    columnNumber: 5
  });
};
var stdin_default = Table;
export {
  stdin_default as default
};
