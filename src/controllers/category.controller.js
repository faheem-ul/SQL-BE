const prisma = require("../prisma");

const createCategory = async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Name is required",
    });
  }

  try {
    const result = await prisma.category.create({
      data: {
        name,
        description,
      },
    });
    res.status(201).json({
      message: "Category created successfully",
      category: result,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({
      message: "An error occurred while creating the category",
      error: error.message,
    });
  }
};

module.exports = { createCategory };
