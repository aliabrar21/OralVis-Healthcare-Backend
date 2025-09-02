import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import scanRoutes from "./routes/scan.js";
import User from "./models/User.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB connected");

        // Auto-seed preconfigured users
        const preUsers = [
            { name: "John Technician", email: "technician@example.com", password: "Tech@123", role: "technician" },
            { name: "Dr. Sarah Dentist", email: "dentist@example.com", password: "Dent@123", role: "dentist" }
        ];

        for (let u of preUsers) {
            const exist = await User.findOne({ email: u.email });
            if (!exist) {
                await User.create(u);
                console.log(`User created: ${u.email}`);
            }
        }

        console.log("Preconfigured users ready!");
    })
    .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/scans", scanRoutes);

app.listen(process.env.PORT || 5000, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);
