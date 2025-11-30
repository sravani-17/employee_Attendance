import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Attendance.deleteMany();

    const manager = await User.create({
      name: "Manager One",
      email: "manager@example.com",
      password: "password123",
      role: "manager",
      employeeId: "MGR001",
      department: "HR"
    });

    const emp1 = await User.create({
      name: "Employee One",
      email: "emp1@example.com",
      password: "password123",
      role: "employee",
      employeeId: "EMP001",
      department: "IT"
    });

    const emp2 = await User.create({
      name: "Employee Two",
      email: "emp2@example.com",
      password: "password123",
      role: "employee",
      employeeId: "EMP002",
      department: "Sales"
    });

    const today = new Date();
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);

    await Attendance.create([
      {
        user: emp1._id,
        date: yesterday,
        checkInTime: new Date(yesterday.setHours(9, 0)),
        checkOutTime: new Date(yesterday.setHours(17, 0)),
        status: "present",
        totalHours: 8
      },
      {
        user: emp2._id,
        date: yesterday,
        checkInTime: new Date(yesterday.setHours(10, 30)),
        checkOutTime: new Date(yesterday.setHours(17, 0)),
        status: "late",
        totalHours: 6.5
      }
    ]);

    console.log("Seed data inserted");
    process.exit(0);
  } catch (error) {
    console.error("Seed error", error);
    process.exit(1);
  }
};

seed();