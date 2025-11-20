import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useMemo, useState } from "react";
import { payments } from "../../api";
import SectionHeader from "../../components/SectionHeader.jsx";
import Table from "../../components/Table.jsx";
import Badge from "../../components/Badge.jsx";
import Pagination from "../../components/Pagination.jsx";
const PaymentsPage = () => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = useMemo(() => {
    return payments.filter(
      (p) => statusFilter === "All" ? true : p.status === statusFilter
    );
  }, [statusFilter]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
    /* @__PURE__ */ jsxDEV(
      SectionHeader,
      {
        title: "Payments",
        subtitle: "Billing history and outstanding balances",
        right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "Export" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 28,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 24,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "flex gap-1 mb-3", children: ["All", "Paid", "Pending", "Overdue"].map((s) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => setStatusFilter(s),
        className: `px-2.5 py-1 rounded-full text-[10px] border transition-colors ${statusFilter === s ? "border-white text-white" : "border-neutral-800 text-neutral-400 hover:border-neutral-500 hover:text-neutral-100"}`,
        children: s
      },
      s,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 35,
        columnNumber: 11
      }
    )) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 33,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 min-h-0 flex flex-col", children: [
      /* @__PURE__ */ jsxDEV(
        Table,
        {
          columns: [
            { key: "member", label: "Member" },
            { key: "amount", label: "Amount" },
            { key: "date", label: "Date" },
            { key: "method", label: "Method" },
            {
              key: "status",
              label: "Status",
              render: (v) => /* @__PURE__ */ jsxDEV(Badge, { status: v }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 58,
                columnNumber: 30
              })
            }
          ],
          data: pageItems
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 49,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV(Pagination, { page, totalPages, onChange: setPage }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 63,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 48,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 23,
    columnNumber: 5
  });
};
var stdin_default = PaymentsPage;
export {
  stdin_default as default
};
