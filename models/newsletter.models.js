const mongoose = require("mongoose")
const NewsletterSchema = new mongoose.Schema({
   email:{
    type:"String",
    unique:true,
    required:[true,"Email Address is mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
})

const  Newsletter = new mongoose.model("Newsletter",NewsletterSchema)

module.exports = Newsletter