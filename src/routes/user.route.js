const express = require("express");
const { upload } = require("../middlewares/multer");
const { registerUser } = require("../controllers/user.controller");

const router = express.Router();

router.post("/register", upload.single("profileImage"), registerUser);

module.exports = router;
