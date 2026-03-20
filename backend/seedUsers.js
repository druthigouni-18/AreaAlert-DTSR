const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/areaalert");

const users = [
{ email: "druthi.gouni@gmail.com", pincode: "500081" },

{ email: "24r01a6623@cmrithyderabad.edu.in", pincode: "500081" },

{ email: "iamsaikiran20@gmail.com", pincode: "500082" },

{ email: "24r01a6614@cmrithyderabad.edu.in", pincode: "500081" }

];

async function seed(){

await User.deleteMany();

await User.insertMany(users);

console.log("Users added");

mongoose.disconnect();

}

seed();