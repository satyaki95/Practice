const express = require("express");
const ejs = require("ejs");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));

const foodRouter = require("./src/router/food.route");

app.use(foodRouter);

const port = 3001;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
