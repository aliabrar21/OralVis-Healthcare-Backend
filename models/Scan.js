import mongoose from "mongoose";

const scanSchema = new mongoose.Schema({
    patientName: String,
    patientID: String,
    scanType: { type: String, default: "RGB" },
    region: { type: String, enum: ["Frontal", "Upper Arch", "Lower Arch"] },
    imageUrl: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    uploadDate: { type: Date, default: Date.now },
});

export default mongoose.model("Scan", scanSchema);
