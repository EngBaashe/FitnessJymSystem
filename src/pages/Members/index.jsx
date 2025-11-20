import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useMemo, useState } from "react";
import { members } from "../../api";
import SearchBar from "../../components/SearchBar.jsx";
import Table from "../../components/Table.jsx";
import Pagination from "../../components/Pagination.jsx";
import Badge from "../../components/Badge.jsx";
import SectionHeader from "../../components/SectionHeader.jsx";
import { motion, AnimatePresence } from "framer-motion";
const MembersPage = () => {
  const [query, setQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const perPage = 8;
  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchesQuery = m.name.toLowerCase().includes(query.toLowerCase()) || m.email.toLowerCase().includes(query.toLowerCase());
      const matchesPlan = planFilter === "All" || m.plan === planFilter;
      return matchesQuery && matchesPlan;
    });
  }, [query, planFilter]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
    /* @__PURE__ */ jsxDEV(
      SectionHeader,
      {
        title: "Members",
        subtitle: "Search, filter and manage Fitness Jym members",
        right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "+ New member" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 37,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 33,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row gap-2 sm:items-center mb-3", children: [
      /* @__PURE__ */ jsxDEV(
        SearchBar,
        {
          value: query,
          onChange: setQuery,
          placeholder: "Search by name or email"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 43,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "flex gap-1", children: ["All", "Premium", "Standard", "Basic"].map((p) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setPlanFilter(p),
          className: `px-2.5 py-1 rounded-full text-[10px] border transition-colors ${planFilter === p ? "border-white text-white" : "border-neutral-800 text-neutral-400 hover:border-neutral-500 hover:text-neutral-100"}`,
          children: p
        },
        p,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 50,
          columnNumber: 13
        }
      )) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 48,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 42,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 min-h-0 flex flex-col", children: [
      /* @__PURE__ */ jsxDEV(
        Table,
        {
          columns: [
            {
              key: "name",
              label: "Member",
              render: (v, row) => /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: () => setSelected(row),
                  className: "text-left text-[11px] hover:text-white transition-colors",
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { children: v }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 76,
                      columnNumber: 19
                    }),
                    /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-neutral-500", children: row.email }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 77,
                      columnNumber: 19
                    })
                  ]
                },
                void 0,
                true,
                {
                  fileName: "<stdin>",
                  lineNumber: 72,
                  columnNumber: 17
                }
              )
            },
            { key: "plan", label: "Plan" },
            {
              key: "status",
              label: "Status",
              render: (v) => /* @__PURE__ */ jsxDEV(Badge, { status: v }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 85,
                columnNumber: 30
              })
            },
            { key: "joined", label: "Joined" }
          ],
          data: pageItems
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 66,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV(Pagination, { page, totalPages, onChange: setPage }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 91,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 65,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { children: selected && /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        className: "fixed inset-0 z-40 flex items-center justify-center bg-black/70",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        children: /* @__PURE__ */ jsxDEV(
          motion.div,
          {
            initial: { opacity: 0, y: 16, scale: 0.96 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: 8, scale: 0.98 },
            transition: { duration: 0.2 },
            className: "w-full max-w-xs sm:max-w-sm app-gradient-border rounded-2xl overflow-hidden",
            children: /* @__PURE__ */ jsxDEV("div", { className: "bg-neutral-950/95 px-4 py-4", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-xs font-medium", children: selected.name }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 112,
                    columnNumber: 21
                  }),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] text-neutral-500", children: selected.email }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 113,
                    columnNumber: 21
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 111,
                  columnNumber: 19
                }),
                /* @__PURE__ */ jsxDEV(Badge, { status: selected.status }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 117,
                  columnNumber: 19
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 110,
                columnNumber: 17
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2 text-[11px] text-neutral-300 mt-2", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-neutral-500 text-[10px]", children: "Plan" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 121,
                    columnNumber: 21
                  }),
                  /* @__PURE__ */ jsxDEV("div", { children: selected.plan }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 122,
                    columnNumber: 21
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 120,
                  columnNumber: 19
                }),
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-neutral-500 text-[10px]", children: "Joined" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 125,
                    columnNumber: 21
                  }),
                  /* @__PURE__ */ jsxDEV("div", { children: selected.joined }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 126,
                    columnNumber: 21
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 124,
                  columnNumber: 19
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 119,
                columnNumber: 17
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "mt-3 flex justify-end gap-2 text-[11px]", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => setSelected(null),
                    className: "px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors",
                    children: "Close"
                  },
                  void 0,
                  false,
                  {
                    fileName: "<stdin>",
                    lineNumber: 130,
                    columnNumber: 19
                  }
                ),
                /* @__PURE__ */ jsxDEV("button", { className: "px-3 py-1.5 rounded-full bg-white text-black hover:bg-neutral-100 transition-colors", children: "Open Profile" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 136,
                  columnNumber: 19
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 129,
                columnNumber: 17
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 109,
              columnNumber: 15
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 102,
            columnNumber: 13
          }
        )
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 96,
        columnNumber: 11
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 94,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 32,
    columnNumber: 5
  });
};
var stdin_default = MembersPage;
export {
  stdin_default as default
};
