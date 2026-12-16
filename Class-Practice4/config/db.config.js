require("dotenv").config();
const mongoose = require("mongoose");

const DBConnect = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    if (!connection) {
      console.log("Failed to connect");
    } else {
      console.log("DB connect successfully");
    }
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = DBConnect;
