// Simple mock data and helpers

export const statsData = [
  { id: 1, label: "Active Members", value: 324, delta: "+12", trend: "up" },
  { id: 2, label: "Monthly Revenue", value: "$18,420", delta: "+8%", trend: "up" },
  { id: 3, label: "Check-ins Today", value: 87, delta: "-4", trend: "down" },
  { id: 4, label: "Active Classes", value: 14, delta: "+2", trend: "up" }
];

export const members = Array.from({ length: 32 }).map((_, i) => ({
  id: i + 1,
  name: `Member ${i + 1}`,
  email: `member${i + 1}@fitnessjym.com`,
  plan: i % 3 === 0 ? "Premium" : i % 3 === 1 ? "Standard" : "Basic",
  status: i % 5 === 0 ? "Inactive" : "Active",
  joined: "2024-0" + ((i % 9) + 1) + "-12"
}));

export const trainers = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: `Trainer ${i + 1}`,
  specialty: i % 2 === 0 ? "Strength" : "Cardio",
  status: i % 4 === 0 ? "Off" : "On Floor",
  contact: "+1 (555) 01" + (20 + i),
  schedule: i % 3 === 0 ? "Morning" : i % 3 === 1 ? "Evening" : "Full Day"
}));

export const payments = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  member: `Member ${i + 1}`,
  amount: "$" + (40 + (i % 6) * 5),
  date: "2024-1" + (i % 2) + "-0" + ((i % 9) + 1),
  method: i % 2 === 0 ? "Card" : "Cash",
  status: i % 5 === 0 ? "Overdue" : i % 4 === 0 ? "Pending" : "Paid"
}));