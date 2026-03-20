const mongoose = require("mongoose");

const PoliceSchema = new mongoose.Schema({
  policeId: String,
  password: String,
  station: String
});

module.exports = mongoose.model("Police", PoliceSchema);