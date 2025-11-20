import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const Badge = ({ status }) => {
  let color = "border-neutral-700 text-neutral-300";
  if (status === "Paid" || status === "Active") color = "border-emerald-500/50 text-emerald-300";
  if (status === "Pending") color = "border-amber-500/60 text-amber-300";
  if (status === "Overdue" || status === "Inactive") color = "border-red-500/60 text-red-300";
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] ${color}`,
      children: status
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 10,
      columnNumber: 5
    }
  );
};
var stdin_default = Badge;
export {
  stdin_default as default
};
