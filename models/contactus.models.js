const mongoose = require("mongoose")
const ContactUsSchema = new mongoose.Schema({
   name:{
    type:"String",
    required:[true,"Name Field is mandatory"]
   },
    email:{
    type:"String",
    required:[true,"Email Address Field is mandatory"]
   },
   phone:{
    type:"String",
    required:[true,"Phone Number Field is mandatory"]
   },
   subject:{
    type:"String",
    required:[true,"Subject Field is mandatory"]
   },
   message:{
    type:"String",
    required:[true,"Message Field is mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
},{timestamps:true})

const  ContactUs = new mongoose.model("ContactUs",ContactUsSchema)

module.exports = ContactUs