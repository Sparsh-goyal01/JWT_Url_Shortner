require("dotenv").config();
const mongoose = require("mongoose");
mongoose.set("strictQuery", true);

async function connectMongodb() {
  return mongoose.connect(process.env.MONGOURL);
}

module.exports = {
  connectMongodb,
};
 