const mongoose = require("mongoose")
const BrandSchema = new mongoose.Schema({
   name:{
    type:"String",
    unique:true,
    required:[true,"Brand Name is mandatory"]
   },
   pic:{
    type:"String",
    required:[true,"Brand Pic Field is Mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
})

const  Brand = new mongoose.model("Brand",BrandSchema)

module.exports = Brand