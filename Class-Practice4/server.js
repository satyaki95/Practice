require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT;
const ConnectDB = require("./src/config/db.config.js");
const studentRoutes = require("./src/routes/student.route.js");

ConnectDB();

app.use(express.json());
app.use("/api", studentRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port localhost:${PORT}`);
});
