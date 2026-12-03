const mongoose = require("mongoose")
const SubcategorySchema = new mongoose.Schema({
   name:{
    type:"String",
    unique:true,
    required:[true,"Subcategory Name is mandatory"]
   },
   pic:{
    type:"String",
    required:[true,"Subcategory Pic Field is Mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
})

const  Subcategory = new mongoose.model("Subcategory",SubcategorySchema)

module.exports = Subcategory