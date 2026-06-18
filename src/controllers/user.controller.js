const prisma = require("../prisma.js");
const bcrypt = require("bcrypt");
// const { uploadOnCloudinary } = require("../utils/cloudinary.js");
const { uploadOnCloudinary } = require("../utils/cloudinary.js");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/tokens.js");

const registerUser = async (req, res) => {
  try {
    const { username, email, password, name } = req.body;
    if (!username || !email) {
      return res
        .status(400)
        .json({ message: "Username and email are required" });
    }

    // console.log("primsa console", prisma.user);

    // find the user with the help of email or username
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          {
            username: username,
          },
          {
            email: email,
          },
        ],
      },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    // hashing of the passsword before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 10); // Implemented password hashing here

    // getting profile image from the request and uploading it to cloudinary
    // const profileImage = req.file?.profileImage[0]?.path;
    const profileImage = req.file?.path;

    if (!profileImage) {
      return res.status(400).json({ message: "Profile image is required" });
    }

    const profileImageUrl = await uploadOnCloudinary(profileImage);

    // creating a new user in the database with the hashed password and profile image URL
    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        name,
        profileImage: profileImageUrl,
      },
    });

    const accessToken = generateAccessToken(newUser);
    const refreshToken = generateRefreshToken(newUser);

    await prisma.user.update({
      where: { id: newUser.id },
      data: { refreshToken },
    });

    res
      .status(200)
      .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser };
