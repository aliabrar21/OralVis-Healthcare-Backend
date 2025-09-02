import express from "express";
import Scan from "../models/Scan.js";
import { protect, roleCheck } from "../middleware/authMiddleware.js";
import multer from "multer";
import { uploadToCloudinary } from "../utils/upload.js";
import fs from "fs";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Upload Scan
router.post("/upload", protect, roleCheck("technician"), upload.single("scanImage"), async (req, res) => {
    try {
        const { patientName, patientID, scanType, region } = req.body;
        const result = await uploadToCloudinary(req.file.path);
        fs.unlinkSync(req.file.path);

        const scan = await Scan.create({
            patientName,
            patientID,
            scanType,
            region,
            imageUrl: result.secure_url,
            uploadedBy: req.user._id
        });

        res.status(201).json(scan);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get all scans
router.get("/", protect, roleCheck("dentist"), async (req, res) => {
    try {
        const scans = await Scan.find().sort({ uploadDate: -1 });
        res.json(scans);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
