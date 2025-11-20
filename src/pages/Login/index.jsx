import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
const LoginPage = () => {
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "h-screen w-screen flex items-center justify-center bg-black", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-32 -right-16 h-64 w-64 rounded-full border border-neutral-900" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 16,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-0 left-10 h-40 w-40 border border-neutral-900 rounded-full" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 17,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 15,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        initial: { opacity: 0, y: 26, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.28, ease: "easeOut" },
        className: "relative z-10 w-full max-w-xs sm:max-w-sm app-gradient-border rounded-3xl overflow-hidden",
        children: /* @__PURE__ */ jsxDEV("div", { className: "bg-neutral-950/90 px-5 py-6 sm:px-7 sm:py-7", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "h-10 w-10 rounded-2xl bg-white text-black flex items-center justify-center text-sm font-semibold", children: "FJ" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 27,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] uppercase tracking-[0.18em] text-neutral-400", children: "Fitness Jym" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 31,
                columnNumber: 15
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "text-sm text-neutral-100", children: "Admin Console" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 34,
                columnNumber: 15
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 30,
              columnNumber: 13
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 26,
            columnNumber: 11
          }),
          /* @__PURE__ */ jsxDEV("form", { onSubmit: submit, className: "space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("label", { className: "text-[11px] text-neutral-400", children: "Email" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 39,
                columnNumber: 15
              }),
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  required: true,
                  type: "email",
                  className: "w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors",
                  placeholder: "admin@fitnessjym.com"
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 40,
                  columnNumber: 15
                }
              )
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 38,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("label", { className: "text-[11px] text-neutral-400", children: "Password" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 48,
                columnNumber: 15
              }),
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  required: true,
                  type: "password",
                  className: "w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors",
                  placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 49,
                  columnNumber: 15
                }
              )
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 47,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "submit",
                className: "w-full mt-2 rounded-2xl bg-white text-black text-xs font-medium py-2.5 hover:bg-neutral-100 transition-colors",
                children: "Sign in"
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 56,
                columnNumber: 13
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 37,
            columnNumber: 11
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 25,
          columnNumber: 9
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 19,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 14,
    columnNumber: 5
  });
};
var stdin_default = LoginPage;
export {
  stdin_default as default
};
