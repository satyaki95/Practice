require("ejs");
require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db.config");
const employeeRouter = require("./src/routes/employee.route");

const app = express();
const PORT = process.env.PORT;

// Connect to MongoDB
connectDB();

// Ejs setup
app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", employeeRouter);

app.listen(PORT, () => {
  console.log(`Server Starts on https://localhost:${PORT}`);
});
