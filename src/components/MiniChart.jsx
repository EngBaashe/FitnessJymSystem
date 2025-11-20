import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { motion } from "framer-motion";
const dummyData = [12, 16, 11, 18, 22, 20, 26, 24];
const MiniChart = () => {
  const max = Math.max(...dummyData);
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full h-20 flex items-end gap-1.5", children: dummyData.map((v, i) => /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { height: 0 },
      animate: { height: `${v / max * 100}%` },
      transition: { duration: 0.4, delay: i * 0.03 },
      className: "flex-1 rounded-full bg-gradient-to-t from-white/5 to-white/40"
    },
    i,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 11,
      columnNumber: 9
    }
  )) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  });
};
var stdin_default = MiniChart;
export {
  stdin_default as default
};
