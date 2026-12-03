const mongoose = require("mongoose")
const CartSchema = new mongoose.Schema({
   product:{
    type: mongoose.Schema.Types.ObjectId,
    ref:  "Product",
    required:[true,"Product Id is Mandatory"]
   },

   user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:  "User",
    required:[true,"User Id is Mandatory"]
   },

   quantity:{
    type: Number,
    required:[true,"Quantity Field is mandatory"]
   },

   color:{
    type: String,
    required:[true,"Product Color Field is mandatory"]
   },

   size:{
    type: String,
    required:[true,"Product Size Field is mandatory"]
   },

   total:{
    type: Number,
    required:[true,"Total Field is mandatory"]
   },
})

const  Cart = new mongoose.model("Cart",CartSchema)

module.exports = Cart