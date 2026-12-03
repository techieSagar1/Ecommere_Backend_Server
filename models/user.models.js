const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
   name:{
    type:"String",
    required:[true,"User Full Name Field is mandatory"]
   },
   username:{
    type:"String",
    unique:true,
    required:[true,"UserName Field is mandatory"]
   },
   email:{
    type:"String",
    unique:true,
    required:[true,"Email Address Field is mandatory"]
   },
   phone:{
    type:"String",
    required:[true,"Phone Number Field is mandatory"]
   },
   password:{
    type:"String",
    required:[true,"Password Field is mandatory"]
   },
   role:{
    type:"String",
    default : "Buyer"
   },

   status:{
    type:"Boolean",
    default:true,
   }
})

const  User = new mongoose.model("User",UserSchema)

module.exports = User