// Simple mock data and helpers

export const statsData = [
  { id: 1, label: "Active Members", value: 324, delta: "+12", trend: "up" },
  { id: 2, label: "Monthly Revenue", value: "$18,420", delta: "+8%", trend: "up" },
  { id: 3, label: "Check-ins Today", value: 87, delta: "-4", trend: "down" },
  { id: 4, label: "Active Classes", value: 14, delta: "+2", trend: "up" }
];

export const members = Array.from({ length: 32 }).map((_, i) => {
  const joinDate = new Date(2024, (i % 12), 1 + (i % 28));
  const expirationDate = new Date(joinDate);
  expirationDate.setMonth(expirationDate.getMonth() + 1); // Monthly membership
  const isOverdue = expirationDate < new Date();

  return {
    member_id: i + 1,
    full_name: `Member ${i + 1}`,
    phone_number: `+254 7${String(10000000 + i).slice(-8)}`,
    gender: i % 2 === 0 ? "male" : "female",
    join_date: joinDate.toISOString().split('T')[0],
    membership_type: i % 3 === 0 ? "Monthly" : i % 3 === 1 ? "Weekly" : "Daily",
    status: isOverdue ? "Overdue" : (i % 5 === 0 ? "Inactive" : "Active"),
    expiration_date: expirationDate.toISOString().split('T')[0],
    profile_image: null // placeholder
  };
});

export const trainers = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: `Trainer ${i + 1}`,
  specialty: i % 2 === 0 ? "Strength" : "Cardio",
  status: i % 4 === 0 ? "Off" : "On Floor",
  contact: "+1 (555) 01" + (20 + i),
  schedule: i % 3 === 0 ? "Morning" : i % 3 === 1 ? "Evening" : "Full Day"
}));

export const payments = Array.from({ length: 48 }).map((_, i) => ({
  payment_id: i + 1,
  member_id: (i % 32) + 1, // Link to members
  payment_date: new Date(2024, (i % 12), 1 + (i % 28)).toISOString().split('T')[0],
  amount: 40 + (i % 6) * 5,
  currency: i % 2 === 0 ? "USD" : "SLSH",
  payment_type: i % 4 === 0 ? "Monthly fee" : i % 4 === 1 ? "Daily fee" : i % 4 === 2 ? "Registration" : "Weekly fee",
  notes: i % 3 === 0 ? "First payment" : ""
}));