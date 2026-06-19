const express = require("express");
const { upload } = require("../middlewares/multer");
const {
  registerUser,
  loginUser,
} = require("../controllers/user.controller.js");

const router = express.Router();

router.post("/register", upload.single("profileImage"), registerUser);
router.post("/login", loginUser);

module.exports = router;
