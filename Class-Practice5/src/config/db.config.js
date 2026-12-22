const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    if (!connection) {
      console.log("DB Connection Failed");
    } else {
      console.log("DB Connection Successful");
    }
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = connectDB;
