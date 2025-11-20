import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar.jsx";
import { useUI } from "../context/UIContext.jsx";
const Layout = () => {
  const location = useLocation();
  const { sidebarCollapsed } = useUI();
  return /* @__PURE__ */ jsxDEV("div", { className: "h-screen flex bg-black text-white overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV(Sidebar, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 13,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex flex-col", children: [
      /* @__PURE__ */ jsxDEV("header", { className: "flex items-center justify-between px-4 sm:px-6 py-3 border-b border-neutral-800 bg-black/70 backdrop-blur-md", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "h-9 w-9 rounded-full border border-neutral-700 flex items-center justify-center text-xs font-semibold", children: "FJ" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 17,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-neutral-400 uppercase tracking-[0.18em]", children: "Fitness Jym" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 21,
              columnNumber: 15
            }),
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm text-neutral-200", children: location.pathname === "/dashboard" ? "Overview" : location.pathname.replace("/", "").replace("-", " ") || "Dashboard" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 24,
              columnNumber: 15
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 20,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 16,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("button", { className: "hidden sm:inline-flex text-xs px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: [
            "Today \u2022 ",
            (/* @__PURE__ */ new Date()).toLocaleDateString()
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 32,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: "/settings",
              className: "h-8 w-8 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xs hover:border-neutral-400 transition-colors",
              children: "\u2699"
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 35,
              columnNumber: 13
            }
          )
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 31,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 15,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "main",
        {
          className: `flex-1 overflow-y-auto app-scrollbar-thin bg-gradient-to-b from-black via-black to-neutral-950 ${sidebarCollapsed ? "" : ""}`,
          children: /* @__PURE__ */ jsxDEV(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.25, ease: "easeOut" },
              className: "h-full px-4 sm:px-6 py-3 sm:py-4",
              children: /* @__PURE__ */ jsxDEV(Outlet, {}, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 57,
                columnNumber: 15
              })
            },
            location.pathname,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 49,
              columnNumber: 13
            }
          ) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 48,
            columnNumber: 11
          })
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 43,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 14,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 12,
    columnNumber: 5
  });
};
var stdin_default = Layout;
export {
  stdin_default as default
};
