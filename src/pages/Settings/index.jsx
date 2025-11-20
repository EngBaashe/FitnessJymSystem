import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import SectionHeader from "../../components/SectionHeader.jsx";
import { useUI } from "../../context/UIContext.jsx";
const SettingsPage = () => {
  const { theme, toggleTheme } = useUI();
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
    /* @__PURE__ */ jsxDEV(
      SectionHeader,
      {
        title: "Settings",
        subtitle: "Personal preferences and system configuration"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 10,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-100 mb-2", children: "Appearance" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 16,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-neutral-400 mb-3", children: "Switch between dark and light mode for the Fitness Jym console." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 19,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: toggleTheme,
            className: "px-3 py-1.5 rounded-full border border-neutral-700 text-[11px] hover:border-neutral-500 transition-colors",
            children: [
              "Toggle theme (current: ",
              theme,
              ")"
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 22,
            columnNumber: 11
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 15,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-100 mb-2", children: "Profile" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 30,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "grid gap-2 text-[11px]", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-neutral-500", children: "Name" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 35,
              columnNumber: 15
            }),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                className: "bg-black border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-100 focus:outline-none focus:border-neutral-500 transition-colors",
                defaultValue: "Alex Carter"
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 36,
                columnNumber: 15
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 34,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-neutral-500", children: "Email" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 42,
              columnNumber: 15
            }),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                className: "bg-black border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-100 focus:outline-none focus:border-neutral-500 transition-colors",
                defaultValue: "admin@fitnessjym.com"
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 43,
                columnNumber: 15
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 41,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("button", { className: "mt-2 px-3 py-1.5 rounded-full bg-white text-black text-[11px] hover:bg-neutral-100 transition-colors", children: "Save changes" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 48,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 33,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 29,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 14,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "mt-4 rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-100 mb-1.5", children: "System preferences" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 55,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-neutral-400", children: "Configure time zone, units and default dashboard filters to keep your Fitness Jym data aligned with your operations." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 58,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 54,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  });
};
var stdin_default = SettingsPage;
export {
  stdin_default as default
};
