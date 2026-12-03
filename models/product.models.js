const mongoose = require("mongoose")
const ProductSchema = new mongoose.Schema({
   name:{
    type: String,
    required:[true,"Product Name is mandatory"]
   },
   maincategory:{
    type: mongoose.Schema.Types.ObjectId,
    ref:  "Maincategory",
    required:[true,"Product Maincategory is Mandatory"]
   },

   subcategory:{
    type: mongoose.Schema.Types.ObjectId,
    ref:  "Subcategory",
    required:[true,"Product Subcategory is Mandatory"]
   },

   brand:{
    type: mongoose.Schema.Types.ObjectId,
    ref:  "Brand",
    required:[true,"Product Brand is Mandatory"]
   },

   color : {
      type: [String],
      required : [true, "Product Color is Required"],
      validate : {
         validator : function (v) {
              return v && v.length > 0;
         },
        message : 'Please Provide Atleast One Product Color'
      }
},

 size : {
      type: [String],
      required : [true, "Product Size is Required"],
      validate : {
         validator : function (v) {
              return v && v.length > 0;
         },
        message : 'Please Provide Atleast One Product Size'
      }
},

 basePrice:{
    type: Number,
    required:[true,"Product Base Price is mandatory"]
   },

  discount:{
    type: Number,
    required:[true,"Product Discount is mandatory"]
   },

   finalPrice:{
    type: Number,
    required:[true,"Product Final Price is mandatory"]
   },

   stock:{
    type: Boolean,
    default : true
   },

   stockQuantity:{
    type: Number,
    required:[true,"Product Stock Quantity is mandatory"]
   },

   description:{
    type: Number,
    default: ""
   },

   pic : {
      type: [String],
      required : [true, "Product Pic is Required"],
      validate : {
         validator : function (v) {
              return v && v.length > 0;
         },
        message : 'Please Provide Atleast One Product Pic'
      }
},

   status:{
    type:"Boolean",
    default:true,
   }
})

const  Product = new mongoose.model("Product",ProductSchema)

module.exports = Product