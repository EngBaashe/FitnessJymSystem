// Simple mock data and helpers

// Somali names data
const somaliFirstNames = [
  'Ahmed', 'Mohamed', 'Hassan', 'Ali', 'Omar', 'Abdullah', 'Salman', 'Yusuf', 'Ibrahim', 'Abdi',
  'Farah', 'Halima', 'Amina', 'Fatima', 'Zahra', 'Maryam', 'Khadija', 'Asma', 'Naima', 'Huda',
  'Abdikadir', 'Abdirahman', 'Abshir', 'Adan', 'Bashir', 'Daahir', 'Faysal', 'Guled', 'Hussein',
  'Ismail', 'Jama', 'Khalid', 'Liban', 'Mahad', 'Nasir', 'Osman', 'Qasim', 'Rashid', 'Saed',
  'Tahir', 'Umar', 'Wali', 'Yasin', 'Zaki', 'Ayan', 'Deeqa', 'Fadumo', 'Hibo', 'Idil'
];

const somaliMiddleNames = [
  'Abdikadir', 'Abdirahman', 'Mohamed', 'Ahmed', 'Hassan', 'Ali', 'Omar', 'Abdullah', 'Yusuf', 'Ibrahim',
  'Abdi', 'Farah', 'Halima', 'Amina', 'Fatima', 'Zahra', 'Maryam', 'Khadija', 'Asma', 'Naima',
  'Huda', 'Salman', 'Bashir', 'Daahir', 'Faysal', 'Guled', 'Hussein', 'Ismail', 'Jama', 'Khalid'
];

const somaliLastNames = [
  'Abdi', 'Ahmed', 'Ali', 'Farah', 'Hassan', 'Hussein', 'Ibrahim', 'Ismail', 'Jama', 'Mohamed',
  'Omar', 'Osman', 'Rashid', 'Saed', 'Salman', 'Yusuf', 'Zahra', 'Abdikadir', 'Abdirahman', 'Abshir',
  'Adan', 'Bashir', 'Daahir', 'Faysal', 'Guled', 'Khalid', 'Liban', 'Mahad', 'Nasir', 'Qasim',
  'Tahir', 'Umar', 'Wali', 'Yasin', 'Zaki', 'Ayan', 'Deeqa', 'Fadumo', 'Hibo', 'Idil'
];

export const statsData = [
  { id: 1, label: "Active Members", value: 324, delta: "+12", trend: "up", color: "blue" },
  { id: 2, label: "Monthly Revenue", value: "$18,420", delta: "+8%", trend: "up", color: "green" },
  { id: 3, label: "Check-ins Today", value: 87, delta: "-4", trend: "down", color: "orange" },
  { id: 4, label: "Active Classes", value: 14, delta: "+2", trend: "up", color: "purple" }
];

export const members = Array.from({ length: 20 }).map((_, i) => {
  const joinDate = new Date(2024, (i % 12), 1 + (i % 28));
  const expirationDate = new Date(joinDate);
  expirationDate.setMonth(expirationDate.getMonth() + 1); // Monthly membership
  const isOverdue = expirationDate < new Date();

  // Generate Somali name
  const firstName = somaliFirstNames[i % somaliFirstNames.length];
  const middleName = somaliMiddleNames[(i + 1) % somaliMiddleNames.length];
  const lastName = somaliLastNames[(i + 2) % somaliLastNames.length];
  const fullName = `${firstName} ${middleName} ${lastName}`;

  // Generate Somali phone number (+252 followed by 8 digits)
  const phoneNumber = `+252${String(60000000 + i).slice(-8)}`;

  return {
    member_id: i + 1,
    full_name: fullName,
    phone_number: phoneNumber,
    gender: i % 2 === 0 ? "male" : "female",
    weight: 50 + (i % 50), // kg, example weight
    branch: i % 3 === 0 ? "Main Branch" : i % 3 === 1 ? "Downtown" : "Westside",
    join_date: joinDate.toISOString().split('T')[0],
    membership_type: i % 3 === 0 ? "Monthly" : i % 3 === 1 ? "Weekly" : "Daily",
    status: isOverdue ? "Overdue" : (i % 5 === 0 ? "Inactive" : "Active"),
    expiration_date: expirationDate.toISOString().split('T')[0],
    created_at: joinDate.toISOString(),
    created_by: `Admin ${i % 5 + 1}`,
    profile_image: null // placeholder
  };
});

export const trainers = Array.from({ length: 20 }).map((_, i) => {
  // Generate Somali name for trainer
  const firstName = somaliFirstNames[(i + 10) % somaliFirstNames.length];
  const middleName = somaliMiddleNames[(i + 11) % somaliMiddleNames.length];
  const lastName = somaliLastNames[(i + 12) % somaliLastNames.length];
  const name = `${firstName} ${middleName} ${lastName}`;

  // Generate Somali phone number (+252 followed by 8 digits)
  const contact = `+252${String(70000000 + i).slice(-8)}`;

  return {
    id: i + 1,
    name: name,
    contact: contact,
    branch: i % 3 === 0 ? "Main Branch" : i % 3 === 1 ? "Downtown" : "Westside",
    gender: i % 2 === 0 ? "male" : "female",
    specialty: i % 2 === 0 ? "Strength" : "Cardio",
    schedule: i % 3 === 0 ? "Morning" : i % 3 === 1 ? "Afternoon" : "Evening",
    status: i % 4 === 0 ? "Inactive" : "Active"
  };
});

export const payments = Array.from({ length: 48 }).map((_, i) => ({
  payment_id: i + 1,
  member_id: (i % 32) + 1, // Link to members
  payment_date: new Date(2024, (i % 12), 1 + (i % 28)).toISOString().split('T')[0],
  amount: 40 + (i % 6) * 5,
  currency: i % 2 === 0 ? "USD" : "SLSH",
  payment_type: i % 4 === 0 ? "Monthly fee" : i % 4 === 1 ? "Daily fee" : i % 4 === 2 ? "Registration" : "Weekly fee",
  notes: i % 3 === 0 ? "First payment" : ""
}));