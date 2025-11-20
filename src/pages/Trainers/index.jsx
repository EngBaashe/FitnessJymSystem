import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { trainers } from "../../api";
import SectionHeader from "../../components/SectionHeader.jsx";
import Table from "../../components/Table.jsx";
import Badge from "../../components/Badge.jsx";
const TrainersPage = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
    /* @__PURE__ */ jsxDEV(
      SectionHeader,
      {
        title: "Trainers",
        subtitle: "Track trainer schedules, availability and performance",
        right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "+ New trainer" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 14,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 10,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 min-h-0", children: /* @__PURE__ */ jsxDEV(
      Table,
      {
        columns: [
          {
            key: "name",
            label: "Trainer",
            render: (v, row) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "h-7 w-7 rounded-full border border-neutral-700 flex items-center justify-center text-[11px]", children: v.charAt(0) }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 27,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "text-[11px]", children: v }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 31,
                  columnNumber: 21
                }),
                /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-neutral-500", children: row.specialty }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 32,
                  columnNumber: 21
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 30,
                columnNumber: 19
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 26,
              columnNumber: 17
            })
          },
          {
            key: "status",
            label: "Status",
            render: (v) => /* @__PURE__ */ jsxDEV(Badge, { status: v }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 42,
              columnNumber: 30
            })
          },
          { key: "schedule", label: "Schedule" },
          { key: "contact", label: "Contact" }
        ],
        data: trainers
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 20,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 19,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  });
};
var stdin_default = TrainersPage;
export {
  stdin_default as default
};
