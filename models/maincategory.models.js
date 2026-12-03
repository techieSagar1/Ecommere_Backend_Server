const mongoose = require("mongoose")
const MaincategorySchema = new mongoose.Schema({
   name:{
    type:"String",
    unique:true,
    required:[true,"Maincategory Name is mandatory"]
   },
   pic:{
    type:"String",
    required:[true,"Maincategory Pic Field is Mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
})

const  Maincategory = new mongoose.model("Maincategory",MaincategorySchema)

module.exports = Maincategory