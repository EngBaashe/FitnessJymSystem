import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const Pagination = ({ page, totalPages, onChange }) => {
  const prev = () => page > 1 && onChange(page - 1);
  const next = () => page < totalPages && onChange(page + 1);
  return /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mt-2 text-[11px] text-neutral-400", children: [
    /* @__PURE__ */ jsxDEV("span", { children: [
      "Page ",
      page,
      " / ",
      totalPages
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 9,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: prev,
          className: "px-2 py-1 rounded-full border border-neutral-800 hover:border-neutral-500 hover:text-white disabled:opacity-40 disabled:hover:border-neutral-800 transition-colors",
          disabled: page === 1,
          children: "Prev"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 13,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: next,
          className: "px-2 py-1 rounded-full border border-neutral-800 hover:border-neutral-500 hover:text-white disabled:opacity-40 disabled:hover:border-neutral-800 transition-colors",
          disabled: page === totalPages,
          children: "Next"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 20,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 8,
    columnNumber: 5
  });
};
var stdin_default = Pagination;
export {
  stdin_default as default
};
