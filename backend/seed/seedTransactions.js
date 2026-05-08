const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

const MONGODB_URI = "mongodb://localhost:27017/finova";

const transactions = [
  { date: "2026-04-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 8500 },
  { date: "2026-04-02", description: "Apartment Rent", category: "Rent", type: "expense", amount: 1850 },
  { date: "2026-04-03", description: "Grocery Store", category: "Food & Dining", type: "expense", amount: 124.76 },
  { date: "2026-04-04", description: "Coffee & Breakfast", category: "Food & Dining", type: "expense", amount: 12.45 },
  { date: "2026-04-05", description: "Electricity Bill", category: "Utilities", type: "expense", amount: 92.3 },
  { date: "2026-04-06", description: "Water Bill", category: "Utilities", type: "expense", amount: 38.9 },
  { date: "2026-04-07", description: "Internet Subscription", category: "Utilities", type: "expense", amount: 49.99 },
  { date: "2026-04-08", description: "Fuel", category: "Transport", type: "expense", amount: 45.2 },
  { date: "2026-04-09", description: "Metro Card Recharge", category: "Transport", type: "expense", amount: 30 },
  { date: "2026-04-10", description: "Online Shopping", category: "Shopping", type: "expense", amount: 119.95 },
  { date: "2026-04-12", description: "Clothing Store", category: "Shopping", type: "expense", amount: 89.5 },
  { date: "2026-04-14", description: "Restaurant Dinner", category: "Food & Dining", type: "expense", amount: 58.6 },
  { date: "2026-04-16", description: "Pharmacy", category: "Healthcare", type: "expense", amount: 21.75 },
  { date: "2026-04-18", description: "Freelance Payment", category: "Freelance", type: "income", amount: 650 },
  { date: "2026-04-20", description: "Ride Share", category: "Transport", type: "expense", amount: 18.4 },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);

  await Transaction.deleteMany({});
  await Transaction.insertMany(transactions);

  console.log("Database seeded successfully");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

