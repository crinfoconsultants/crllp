const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
cloudinary,
params:{
folder:"cr-advocates",
allowed_formats:["jpg","png","jpeg","pdf","doc","docx"]
}
});

const upload = multer({ storage });

module.exports = upload;