const express = require("express");
const prisma = require("../prisma");
const { createCategory } = require("../controllers/category.controller");

const router = express.Router();

// make the catergory route

router.post("/create-category", createCategory);

module.exports = router;
