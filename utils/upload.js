import cloudinary from "cloudinary";

console.log("Cloudinary config test:");
console.log("Cloud Name:", process.env.CLOUD_NAME);
console.log("API Key:", process.env.CLOUD_API_KEY ? "Loaded" : "Missing");

cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

export const uploadToCloudinary = async (filePath) => {
    return await cloudinary.v2.uploader.upload(filePath, { folder: "oralvis_scans" });
};
