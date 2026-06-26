import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../.env') });
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Employee, { DEPARTMENTS, STATUSES } from './models/Employee.js';

const firstNames = [
  'Aarav', 'Diya', 'Vivaan', 'Ananya', 'Aditya', 'Ishita', 'Arjun', 'Sara',
  'Kabir', 'Meera', 'Rohan', 'Nisha', 'Karan', 'Priya', 'Dev', 'Tara',
  'Aryan', 'Riya', 'Yash', 'Kavya', 'Aman', 'Sneha', 'Ved', 'Pooja',
  'Neil', 'Anjali', 'Raj', 'Simran', 'Om', 'Trisha', 'Sahil', 'Naina',
  'Lucas', 'Emma', 'Noah', 'Olivia', 'Liam', 'Sophia', 'Ethan', 'Mia',
];
const lastNames = [
  'Sharma', 'Patel', 'Reddy', 'Mehta', 'Nair', 'Iyer', 'Gupta', 'Singh',
  'Khan', 'Das', 'Bose', 'Rao', 'Kapoor', 'Joshi', 'Verma', 'Pillai',
  'Smith', 'Johnson', 'Williams', 'Brown',
];
const designationsByDept = {
  Engineering: ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'QA Engineer', 'DevOps Engineer'],
  Product: ['Product Manager', 'Associate PM', 'Product Analyst'],
  Design: ['UI Designer', 'UX Designer', 'Design Lead'],
  Marketing: ['Marketing Executive', 'Content Strategist', 'SEO Specialist'],
  Sales: ['Sales Executive', 'Account Manager', 'Sales Lead'],
  'Human Resources': ['HR Executive', 'HR Manager', 'Recruiter'],
  Finance: ['Accountant', 'Financial Analyst', 'Finance Manager'],
  Support: ['Support Agent', 'Support Lead', 'Customer Success'],
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomDate = () => {
  const now = Date.now();
  const past = now - Math.floor(Math.random() * 18) * 30 * 24 * 60 * 60 * 1000;
  return new Date(past);
};

const buildEmployees = (count) => {
  const used = new Set();
  const employees = [];
  for (let i = 0; i < count; i += 1) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    const department = pick(DEPARTMENTS);
    let email = `${first}.${last}${i}`.toLowerCase() + '@company.com';
    while (used.has(email)) email = `${first}.${last}${i}${Math.random()}@company.com`;
    used.add(email);
    employees.push({
      name: `${first} ${last}`,
      email,
      department,
      designation: pick(designationsByDept[department]),
      status: pick([...STATUSES, 'Active', 'Active']),
      joiningDate: randomDate(),
    });
  }
  return employees;
};

const run = async () => {
  try {
    await connectDB();

    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';

    await User.deleteMany({});
    await Employee.deleteMany({});

    await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`👤 Admin created → ${adminEmail} / ${adminPassword}`);

    const employees = buildEmployees(48);
    await Employee.insertMany(employees);
    console.log(`👥 Inserted ${employees.length} employees`);

    console.log('🌱 Seed complete');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

run();
