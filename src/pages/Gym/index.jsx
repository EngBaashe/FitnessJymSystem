import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import SectionHeader from "../../components/SectionHeader.jsx";
import Table from "../../components/Table.jsx";
const equipmentData = [
  { id: 1, name: "Treadmill", zone: "Cardio", status: "Available" },
  { id: 2, name: "Power Rack", zone: "Strength", status: "In Use" },
  { id: 3, name: "Rowing Machine", zone: "Cardio", status: "Maintenance" }
];
const programsData = [
  { id: 1, name: "Hypertrophy Split", level: "Intermediate", duration: "8 weeks" },
  { id: 2, name: "Fat Loss Circuit", level: "Beginner", duration: "6 weeks" },
  { id: 3, name: "Strength Foundations", level: "Beginner", duration: "10 weeks" }
];
const classesData = [
  { id: 1, name: "HIIT", trainer: "Trainer 3", time: "07:00", room: "Studio A" },
  { id: 2, name: "Spin", trainer: "Trainer 5", time: "18:00", room: "Studio B" },
  { id: 3, name: "Strength Camp", trainer: "Trainer 1", time: "19:30", room: "Floor" }
];
const EquipmentPage = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Equipment",
      subtitle: "Asset list, zones and live availability",
      right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "+ Add equipment" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 29,
        columnNumber: 9
      })
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 25,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV(
    Table,
    {
      columns: [
        { key: "name", label: "Equipment" },
        { key: "zone", label: "Zone" },
        { key: "status", label: "Status" }
      ],
      data: equipmentData
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 34,
      columnNumber: 5
    }
  )
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 24,
  columnNumber: 3
});
const ProgramsPage = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Workout programs",
      subtitle: "Standardized training templates",
      right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "+ New program" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 51,
        columnNumber: 9
      })
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 47,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV(
    Table,
    {
      columns: [
        { key: "name", label: "Program" },
        { key: "level", label: "Level" },
        { key: "duration", label: "Duration" }
      ],
      data: programsData
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 56,
      columnNumber: 5
    }
  )
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 46,
  columnNumber: 3
});
const ClassesPage = () => /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col", children: [
  /* @__PURE__ */ jsxDEV(
    SectionHeader,
    {
      title: "Class schedules",
      subtitle: "Group classes by room and trainer",
      right: /* @__PURE__ */ jsxDEV("button", { className: "text-[11px] px-3 py-1.5 rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors", children: "+ New class" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 73,
        columnNumber: 9
      })
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 69,
      columnNumber: 5
    }
  ),
  /* @__PURE__ */ jsxDEV(
    Table,
    {
      columns: [
        { key: "name", label: "Class" },
        { key: "trainer", label: "Trainer" },
        { key: "time", label: "Time" },
        { key: "room", label: "Room" }
      ],
      data: classesData
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 78,
      columnNumber: 5
    }
  )
] }, void 0, true, {
  fileName: "<stdin>",
  lineNumber: 68,
  columnNumber: 3
});
export {
  ClassesPage,
  EquipmentPage,
  ProgramsPage
};
