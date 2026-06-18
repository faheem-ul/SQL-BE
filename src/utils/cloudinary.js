const cloudinary = require("cloudinary").v2;
const fs = require("fs");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const uploadOnCloudinary = async (filePath) => {
  if (!filePath) {
    throw new Error("File path is required for uploading to Cloudinary");
    return;
  }
  try {
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto", // Automatically detect the file type
    });
    fs.unlinkSync(filePath); // Delete the file from local storage after upload
    return uploadResult.secure_url;
  } catch (error) {
    throw new Error("Error uploading file to Cloudinary");
  }
};

module.exports = { uploadOnCloudinary };
