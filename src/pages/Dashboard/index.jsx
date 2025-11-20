import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { statsData, members, trainers, payments } from "../../api";
import StatCard from "../../components/StatCard.jsx";
import MiniChart from "../../components/MiniChart.jsx";
import Table from "../../components/Table.jsx";
import Badge from "../../components/Badge.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";
const DashboardPage = () => {
  const latestMembers = members.slice(0, 5);
  const latestPayments = payments.slice(0, 5);
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxDEV(
      SectionHeader,
      {
        title: "Dashboard",
        subtitle: "Live overview of core Fitness Jym activity",
        right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "Export snapshot" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 19,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 15,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: statsData.map((s, i) => /* @__PURE__ */ jsxDEV(StatCard, { index: i, ...s }, s.id, false, {
      fileName: "<stdin>",
      lineNumber: 26,
      columnNumber: 11
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 24,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] uppercase tracking-[0.16em] text-neutral-500", children: "Member Growth" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 34,
              columnNumber: 15
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-neutral-300 mt-0.5", children: "Week-over-week check-ins" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 37,
              columnNumber: 15
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 33,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 text-[10px] text-neutral-400", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "h-2 w-2 rounded-full bg-white/60" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 42,
              columnNumber: 15
            }),
            " This month"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 41,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 32,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(MiniChart, {}, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 45,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "text-[11px] uppercase tracking-[0.16em] text-neutral-500", children: "Revenue" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 51,
              columnNumber: 15
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-neutral-300 mt-0.5", children: "Monthly breakdown by plan" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 54,
              columnNumber: 15
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 50,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-neutral-200 font-medium", children: "$18.4k" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 58,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 49,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(MiniChart, {}, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 60,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 48,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 30,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4 flex-1 min-h-0", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col min-h-0", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-200", children: "Recent Members" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 67,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("button", { className: "text-[10px] text-neutral-500 hover:text-neutral-200 transition-colors", children: "View all" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 68,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 66,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1 min-h-0", children: /* @__PURE__ */ jsxDEV(
          Table,
          {
            columns: [
              { key: "name", label: "Member" },
              { key: "plan", label: "Plan" },
              { key: "status", label: "Status", render: (v) => /* @__PURE__ */ jsxDEV(Badge, { status: v }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 77,
                columnNumber: 66
              }) }
            ],
            data: latestMembers
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 73,
            columnNumber: 13
          }
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 72,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 65,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col min-h-0", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-200", children: "Recent Payments" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 86,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("button", { className: "text-[10px] text-neutral-500 hover:text-neutral-200 transition-colors", children: "View all" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 87,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 85,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1 min-h-0", children: /* @__PURE__ */ jsxDEV(
          Table,
          {
            columns: [
              { key: "member", label: "Member" },
              { key: "amount", label: "Amount" },
              { key: "status", label: "Status", render: (v) => /* @__PURE__ */ jsxDEV(Badge, { status: v }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 96,
                columnNumber: 66
              }) }
            ],
            data: latestPayments
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 92,
            columnNumber: 13
          }
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 91,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 84,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 64,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 14,
    columnNumber: 5
  });
};
var stdin_default = DashboardPage;
export {
  stdin_default as default
};
