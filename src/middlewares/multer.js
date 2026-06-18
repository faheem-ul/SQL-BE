const multer = require("multer");
const path = require("path");

// Set up storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Directory to save uploaded files
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname); // Rename file with timestamp
  },
});

// export const upload = multer({ storage: storage });
const upload = multer({ storage: storage });

module.exports = { upload };
