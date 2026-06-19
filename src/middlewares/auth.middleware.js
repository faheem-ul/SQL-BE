const jwt = require("jsonwebtoken");
const prisma = require("../prisma.js");

const verifyJWT = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized. No token was found" });
    }

    const decodedToken = await jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET,
    );

    const user = await prisma.user.findUnique({
      where: { id: decodedToken.id },
      omit: {
        password: true,
        refreshToken: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized. user not found with the provided token",
      });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { verifyJWT };
