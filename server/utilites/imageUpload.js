const cloudinary = require("../config/cloudinaryConfig");
const fs = require("fs/promises");

const uploadToCloudinary = (filePath) => {
    return new Promise(async (resolve, reject) => {
        cloudinary.uploader.upload(
            filePath,
            { folder: 'products' },
            async (error, result) => {
                try {
                    await fs.unlink(filePath);
                } catch (cleanupError) {
                    if (cleanupError.code !== "ENOENT") {
                        console.error("Failed to remove temporary upload:", cleanupError);
                    }
                }
                if (error) return reject(error);
                resolve(result.secure_url);
            }
        )
    })
}

const deleteFromCloudinary = async (imageUrl) => {
    if (!imageUrl) return;

    const url = new URL(imageUrl);
    const parts = url.pathname.split("/");
    const uploadIndex = parts.indexOf("upload");
    if (uploadIndex === -1) return;

    const versionIndex = parts.findIndex((part, index) =>
        index > uploadIndex && /^v\d+$/.test(part)
    );
    const publicIdParts = (versionIndex === -1
        ? parts.slice(uploadIndex + 1)
        : parts.slice(versionIndex + 1)
    ).join("/").replace(/\.[^.]+$/, "");

    if (publicIdParts) {
        await cloudinary.uploader.destroy(publicIdParts);
    }
};

module.exports = { uploadToCloudinary, deleteFromCloudinary }