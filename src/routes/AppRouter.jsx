import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../layouts/layout.jsx";
import LoginPage from "../pages/Login/index.jsx";
import DashboardPage from "../pages/Dashboard/index.jsx";
import MembersPage from "../pages/Members/index.jsx";
import TrainersPage from "../pages/Trainers/index.jsx";
import PaymentsPage from "../pages/Payments/index.jsx";
import SettingsPage from "../pages/Settings/index.jsx";
import {
  AttendanceReport,
  FinanceReport,
  MembersReport,
  TrainersReport
} from "../pages/Reports/index.jsx";
import {
  EquipmentPage,
  ProgramsPage,
  ClassesPage
} from "../pages/Gym/index.jsx";
const AppRouter = () => {
  return /* @__PURE__ */ jsxDEV(Routes, { children: [
    /* @__PURE__ */ jsxDEV(Route, { path: "/login", element: /* @__PURE__ */ jsxDEV(LoginPage, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 25,
      columnNumber: 37
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 25,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Route, { element: /* @__PURE__ */ jsxDEV(Layout, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 26,
      columnNumber: 23
    }), children: [
      /* @__PURE__ */ jsxDEV(Route, { path: "/", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/dashboard", replace: true }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 27,
        columnNumber: 34
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 27,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/dashboard", element: /* @__PURE__ */ jsxDEV(DashboardPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 28,
        columnNumber: 43
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 28,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/members", element: /* @__PURE__ */ jsxDEV(MembersPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 29,
        columnNumber: 41
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 29,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/trainers", element: /* @__PURE__ */ jsxDEV(TrainersPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 30,
        columnNumber: 42
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 30,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/payments", element: /* @__PURE__ */ jsxDEV(PaymentsPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 42
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/reports/attendance", element: /* @__PURE__ */ jsxDEV(AttendanceReport, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 33,
        columnNumber: 52
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 33,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/reports/finance", element: /* @__PURE__ */ jsxDEV(FinanceReport, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 34,
        columnNumber: 49
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 34,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/reports/members", element: /* @__PURE__ */ jsxDEV(MembersReport, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 35,
        columnNumber: 49
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 35,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/reports/trainers", element: /* @__PURE__ */ jsxDEV(TrainersReport, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 36,
        columnNumber: 50
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 36,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/gym/equipment", element: /* @__PURE__ */ jsxDEV(EquipmentPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 38,
        columnNumber: 47
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 38,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/gym/programs", element: /* @__PURE__ */ jsxDEV(ProgramsPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 39,
        columnNumber: 46
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 39,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/gym/classes", element: /* @__PURE__ */ jsxDEV(ClassesPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 40,
        columnNumber: 45
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 40,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(Route, { path: "/settings", element: /* @__PURE__ */ jsxDEV(SettingsPage, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 42,
        columnNumber: 42
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 42,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 26,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Route, { path: "*", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/dashboard", replace: true }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 44,
      columnNumber: 32
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 44,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 24,
    columnNumber: 5
  });
};
var stdin_default = AppRouter;
export {
  stdin_default as default
};
