import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import SectionHeader from "../../components/SectionHeader.jsx";
import MiniChart from "../../components/MiniChart.jsx";
const Block = ({ title, description }) => /* @__PURE__ */ jsxDEV("div", { className: "rounded-2xl border border-neutral-900 bg-neutral-950/90 px-4 py-3 app-gradient-border", children: [
  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium text-neutral-100", children: title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 9,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-neutral-500 mt-0.5", children: description }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 10,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 8,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("button", { className: "text-[10px] text-neutral-400 hover:text-neutral-100 transition-colors", children: "Export" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 7,
    columnNumber: 5
  }),
  /* @__PURE__ */ jsxDEV(MiniChart, {}, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 16,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 6,
  columnNumber: 3
});
const AttendanceReport = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Attendance",
      subtitle: "Daily and weekly member attendance trends"
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 22,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4 flex-1", children: [
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Check-ins by day",
        description: "Last 14 days of front-desk activity"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 27,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Peak hours",
        description: "Time-of-day distribution across members"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 26,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 21,
  columnNumber: 3
});
const FinanceReport = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Finance",
      subtitle: "Revenue, dues and membership breakdown"
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 41,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4 flex-1", children: [
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Revenue by plan",
        description: "Membership revenue segmented by plan"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 46,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Overdue balances",
        description: "Aging breakdown for outstanding invoices"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 50,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 45,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 40,
  columnNumber: 3
});
const MembersReport = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Member growth",
      subtitle: "Acquisition, churn and net growth"
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 60,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4 flex-1", children: [
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "New vs churned",
        description: "Month-over-month membership movement"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 65,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Retention",
        description: "Member retention by membership age"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 69,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 64,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 59,
  columnNumber: 3
});
const TrainersReport = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Trainer performance",
      subtitle: "Sessions, utilization and member feedback"
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 79,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-4 flex-1", children: [
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Session volume",
        description: "Number of PT and class sessions per trainer"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 84,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV(
      Block,
      {
        title: "Utilization",
        description: "Load vs capacity for on-floor trainers"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 88,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 83,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 78,
  columnNumber: 3
});
export {
  AttendanceReport,
  FinanceReport,
  MembersReport,
  TrainersReport
};
