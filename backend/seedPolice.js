const mongoose = require("mongoose");
const Police = require("./models/Police");

mongoose.connect("mongodb://127.0.0.1:27017/areaalert");

const police = [

{
policeId: "police001",
password: "12345",
station: "Madhapur Police Station"
}

];

async function seed(){

await Police.deleteMany();

await Police.insertMany(police);

console.log("Police credentials added");

mongoose.disconnect();

}

seed();