require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const categoryRoutes = require("./routes/category.route");
const userRoutes = require("./routes/user.route");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res) => {
  res.send("Food Website BE is running!");
});

app.use("/api/category", categoryRoutes);
app.use("/api/user", userRoutes);
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
