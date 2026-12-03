const mongoose = require("mongoose")
const FeatureSchema = new mongoose.Schema({
   name:{
    type:"String",
    unique:true,
    required:[true,"Feature Name is mandatory"]
   },
   icon:{
    type:"String",
    required:[true,"Feature icon Field is Mandatory"]
   },
   shortDescription:{
    type:"String",
    required:[true,"Feature Short Description Field is Mandatory"]
   },
   status:{
    type:"Boolean",
    default:true,
   }
})

const  Feature = new mongoose.model("Feature",FeatureSchema)

module.exports = Feature