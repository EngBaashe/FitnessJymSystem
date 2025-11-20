import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { motion } from "framer-motion";
const StatCard = ({ label, value, delta, trend, index }) => {
  const isUp = trend === "up";
  return /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.25, delay: index * 0.04 },
      className: "relative rounded-2xl border border-neutral-900 bg-gradient-to-b from-neutral-950 to-black/90 px-4 py-3 app-gradient-border overflow-hidden",
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] uppercase tracking-[0.16em] text-neutral-500", children: label }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 15,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(
              "span",
              {
                className: `px-2 py-0.5 rounded-full text-[10px] border ${isUp ? "border-emerald-500/40 text-emerald-400" : "border-red-500/40 text-red-400"}`,
                children: [
                  isUp ? "\u25B2" : "\u25BC",
                  " ",
                  delta
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 18,
                columnNumber: 11
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 14,
            columnNumber: 9
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-baseline gap-1", children: /* @__PURE__ */ jsxDEV("span", { className: "text-xl font-semibold tracking-tight", children: value }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 29,
            columnNumber: 11
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 28,
            columnNumber: 9
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 13,
          columnNumber: 7
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "pointer-events-none absolute inset-0 opacity-20", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-10 -right-10 h-20 w-20 rounded-full border border-neutral-800" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 33,
            columnNumber: 9
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute -bottom-8 -left-4 h-16 w-16 border border-neutral-900 rounded-full" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 34,
            columnNumber: 9
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 32,
          columnNumber: 7
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 7,
      columnNumber: 5
    }
  );
};
var stdin_default = StatCard;
export {
  stdin_default as default
};
