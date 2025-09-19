const mongoose = require("mongoose");

const ConnectDb = async () => {
   await mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("Database is Connecting Succesfully"))
    .catch(() => console.log("error at connecting"));
};
module.exports=ConnectDb