const express = require("express");
const { upload } = require("../middlewares/multer");
const { verifyJWT } = require("../middlewares/auth.middleware");
const {
  registerUser,
  loginUser,
  logoutUser,
} = require("../controllers/user.controller.js");

const router = express.Router();

router.post("/register", upload.single("profileImage"), registerUser);
router.post("/login", loginUser);
router.post("/logout", verifyJWT, logoutUser);

module.exports = router;
