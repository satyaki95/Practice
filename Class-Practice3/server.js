const express = require("express");
const app = express();
const PORT = 3000;
const ejs = require("ejs");

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));

const dashboardRouter = require("./src/router/dashboard.route");
app.use(dashboardRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
