import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "../context/UIContext.jsx";
import { gymLogoText } from "../assets";
const navLinkClass = ({ isActive }) => [
  "group flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all duration-200",
  "hover:bg-neutral-900/70",
  isActive ? "bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,0.12)]" : "text-neutral-300"
].join(" ");
const SubLink = ({ to, label, collapsed }) => /* @__PURE__ */ jsxDEV(NavLink, { to, className: navLinkClass, children: [
  /* @__PURE__ */ jsxDEV(
    "span",
    {
      className: `h-1 w-1 rounded-full ${collapsed ? "hidden" : "bg-neutral-500 group-[.active]:bg-black"}`
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 18,
      columnNumber: 5
    }
  ),
  !collapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px] tracking-wide", children: label }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 23,
    columnNumber: 20
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 17,
  columnNumber: 3
});
const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar, toggleTheme, theme } = useUI();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxDEV(
    motion.aside,
    {
      animate: { width: sidebarCollapsed ? 64 : 232 },
      transition: { duration: 0.25, ease: "easeOut" },
      className: "h-full border-r border-neutral-900 bg-black/95 backdrop-blur-xl flex flex-col",
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between px-3 pt-3 pb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "h-9 w-9 rounded-xl bg-white text-black flex items-center justify-center text-xs font-semibold", children: gymLogoText }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 39,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(AnimatePresence, { initial: false, children: !sidebarCollapsed && /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -8 },
                className: "flex flex-col",
                children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold tracking-[0.18em] uppercase", children: "Fitness Jym" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 50,
                    columnNumber: 17
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-neutral-400", children: "Admin control center" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 53,
                    columnNumber: 17
                  })
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 44,
                columnNumber: 15
              }
            ) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 42,
              columnNumber: 11
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 38,
            columnNumber: 9
          }),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: toggleSidebar,
              className: "h-7 w-7 rounded-full border border-neutral-800 flex items-center justify-center text-[11px] text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors",
              children: sidebarCollapsed ? "\u203A" : "\u2039"
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 60,
              columnNumber: 9
            }
          )
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 37,
          columnNumber: 7
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "px-3 pb-2", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => navigate("/dashboard"),
            className: "w-full app-gradient-border rounded-xl overflow-hidden",
            children: /* @__PURE__ */ jsxDEV("div", { className: "relative z-10 flex items-center gap-3 px-3 py-2 bg-neutral-950/90", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "h-7 w-7 rounded-full bg-white text-black flex items-center justify-center text-[11px)", children: "A" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 74,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-medium", children: "Alex Carter" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 79,
                  columnNumber: 17
                }),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-neutral-400", children: "Gym Administrator" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 80,
                  columnNumber: 17
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 78,
                columnNumber: 15
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 73,
              columnNumber: 11
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 69,
            columnNumber: 9
          }
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 68,
          columnNumber: 7
        }),
        /* @__PURE__ */ jsxDEV("nav", { className: "flex-1 px-2 pt-2 pb-3 space-y-4 overflow-y-auto app-scrollbar-thin", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            !sidebarCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5", children: "Main" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 92,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV(NavLink, { to: "/dashboard", className: navLinkClass, children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: "\u{1F3E0}" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 97,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px]", children: "Dashboard" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 98,
                columnNumber: 35
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 96,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(NavLink, { to: "/members", className: navLinkClass, children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: "\u{1F465}" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 101,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px]", children: "Members" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 102,
                columnNumber: 35
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 100,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(NavLink, { to: "/trainers", className: navLinkClass, children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: "\u{1F3CB}\uFE0F\u200D\u2642\uFE0F" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 105,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px]", children: "Trainers" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 106,
                columnNumber: 35
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 104,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(NavLink, { to: "/payments", className: navLinkClass, children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: "\u{1F4B3}" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 109,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px]", children: "Payments" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 110,
                columnNumber: 35
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 108,
              columnNumber: 11
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 90,
            columnNumber: 9
          }),
          /* @__PURE__ */ jsxDEV("div", { children: [
            !sidebarCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5", children: "Reports" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 116,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/reports/attendance", label: "Attendance", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 120,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/reports/finance", label: "Finance", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 121,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/reports/members", label: "Member Growth", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 122,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/reports/trainers", label: "Trainer Performance", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 123,
              columnNumber: 11
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 114,
            columnNumber: 9
          }),
          /* @__PURE__ */ jsxDEV("div", { children: [
            !sidebarCollapsed && /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] uppercase tracking-[0.2em] text-neutral-500 px-2 mb-1.5", children: "Gym & Fitness" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 128,
              columnNumber: 13
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/gym/equipment", label: "Equipment", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 132,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/gym/programs", label: "Workout Programs", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 133,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(SubLink, { to: "/gym/classes", label: "Class Schedules", collapsed: sidebarCollapsed }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 134,
              columnNumber: 11
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 126,
            columnNumber: 9
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 89,
          columnNumber: 7
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "px-3 pb-3 pt-2 border-t border-neutral-900 space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: toggleTheme,
              className: "w-full flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-800 text-xs text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors",
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: theme === "dark" ? "\u{1F319}" : "\u2600\uFE0F" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 144,
                    columnNumber: 13
                  }),
                  !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { children: "Theme" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 145,
                    columnNumber: 35
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 143,
                  columnNumber: 11
                }),
                !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-neutral-500 uppercase tracking-[0.18em]", children: theme === "dark" ? "Dark" : "Light" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 148,
                  columnNumber: 13
                })
              ]
            },
            void 0,
            true,
            {
              fileName: "<stdin>",
              lineNumber: 139,
              columnNumber: 9
            }
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxDEV(NavLink, { to: "/settings", className: navLinkClass, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "\u2699" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 155,
                columnNumber: 13
              }),
              !sidebarCollapsed && /* @__PURE__ */ jsxDEV("span", { className: "text-[11px]", children: "Settings" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 156,
                columnNumber: 35
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 154,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => navigate("/login"),
                className: "flex-1 flex items-center justify-center px-3 py-2 rounded-lg border border-neutral-800 text-xs text-neutral-300 hover:border-red-500 hover:text-red-400 transition-colors",
                children: !sidebarCollapsed ? "Logout" : "\u23FB"
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 158,
                columnNumber: 11
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 153,
            columnNumber: 9
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 138,
          columnNumber: 7
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 32,
      columnNumber: 5
    }
  );
};
var stdin_default = Sidebar;
export {
  stdin_default as default
};
