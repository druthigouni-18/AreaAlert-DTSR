const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
require("dotenv").config();

const User = require("./models/User");
const Police = require("./models/Police");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

/* MongoDB connection */

mongoose.connect("mongodb://127.0.0.1:27017/areaalert")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));
/* Multer photo upload */

const storage = multer.diskStorage({

destination:(req,file,cb)=>{
cb(null,"uploads/");
},

filename:(req,file,cb)=>{
cb(null,Date.now()+path.extname(file.originalname));
}

});

const upload = multer({storage});

/* Email transporter */

const transporter = nodemailer.createTransport({

service:"gmail",

auth:{
user:process.env.EMAIL,
pass:process.env.PASS
}

});

/* Police Login */

app.post("/police-login", async(req,res)=>{

const {id,password} = req.body;

const police = await Police.findOne({
policeId:id,
password:password
});

if(police){

res.json({
success:true,
station:police.station
});

}
else{

res.json({
success:false,
message:"Invalid credentials"
});

}

});

/* Send Alert */

app.post("/send-alert", upload.single("photo"), async(req,res)=>{

const {type,name,desc,location,reporter} = req.body;

console.log("Received alert:",req.body);

const users = await User.find({pincode:location});

const emails = users.map(u=>u.email);

if(emails.length===0){

return res.json({
message:"No users found in this location"
});

}

const photoPath = req.file ? req.file.path : null;

const mailOptions = {

from:process.env.EMAIL,

to:emails.join(","),

subject:"🚨 Area Alert",

text:`

🚨 AREA ALERT 🚨

Type: ${type}

Name/Item: ${name}

Location: ${location}

Details:
${desc}

Reporter Contact:
${reporter}

`,

attachments: photoPath ? [

{
filename:"alert-photo.jpg",
path:photoPath
}

] : []

};

try{

await transporter.sendMail(mailOptions);

console.log("Mail sent to:",emails);

res.json({
message:"Alert sent successfully"
});

}

catch(err){

console.log(err);

res.status(500).json({
message:"Email failed"
});

}

});

/* Start server */

app.listen(5000,()=>{
console.log("Server running on port 5000");
});