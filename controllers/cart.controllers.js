const Cart = require("../models/cart.models")


async function createRecord(req,res){
   try{
    let data = new Cart(req.body)
    await data.save()

    let finalData = await Cart.findOne({_id:data._id})
         .populate("user",["name", "username"])
         .populate({
          path: "product",
          select: "name brand finalPrice stockQuantity pic",
          populate: {
            path: "brand",
            select: "-_id name"
          },
          options:{
            slice:{
              pic: 1
            }
          }
         })


    res.send({
        result:"Done",
        data: finalData
    })
   }
   catch(error){
    if(req.files){
        Array.from(req.files).forEach(x=>{
          deletePic(x.path)
        })
    }
    let   errorMessage = Object.fromEntries(Object.keys(error?.errors).map(key=>[key,error?.errors[key]?.message]))
    res.status(Object.values(errorMessage).length===0?500:400).send({
      result:"Fail",
      reason: Object.values(errorMessage).length===0 ? "Internal Server Error":errorMessage  
    })
   }
}
async function getRecord(req,res){
   try{
   let data = await Cart.find().sort({_id: -1})
           .populate("user",["name", "username"])
         .populate({
          path: "product",
          select: "name brand finalPrice stockQuantity pic",
          populate: {
            path: "brand",
            select: "-_id name"
          },
          options:{
            slice:{
              pic: 1
            }
          }
         })

 
 
    res.send({
    result : "Done",
    count: data.length,
    data:data
   })
   }
   catch(error){
    res.status(500).send({
        result : "Fail",
        reason: "Internal Server Error"
    })
   }
}


async function getSingleRecord(req,res){
   try{
   let data = await Cart.findOne({_id:req.params._id})
           .populate("user",["name", "username"])
         .populate({
          path: "product",
          select: "name brand finalPrice stockQuantity pic",
          populate: {
            path: "brand",
            select: "-_id name"
          },
          options:{
            slice:{
              pic: 1
            }
          }
         })

  
  
  
    if(data){
    res.send({
    result : "Done",
    data:data
   })
   }
   else{
    res.status(404).send({
        result: "Fail",
        reason: "No Such Record Found"
    })
   }
 }
   catch(error){
    res.status(500).send({
       result: "Fail",
       reason: "Internal Server Error"
    })
  }
}


async function updateRecord(req,res){
    try{
   let data = await Cart.findOne({_id:req.params._id})

  .populate("user",["name", "username"])
         .populate({
          path: "product",
          select: "name brand finalPrice stockQuantity pic",
          populate: {
            path: "brand",
            select: "-_id name"
          },
          options:{
            slice:{
              pic: 1
            }
          }
         })


   if(data){
     data.quantity= req.body.quantity??data.quantity
     data.total= req.body.total??data.total
    
     await data.save()

   
    res.send({
    result : "Done",
    data:data
   })
   }
   else{
    res.status(404).send({
        result: "Fail",
        reason: "No Such Record Found"
    })
   }
 }
   catch(error){
    if(req.files){
        Array.from(req.files).forEach(x=>{
          deletePic(x.path)
        })
    }
    let errorMessage = Object.fromEntries(Object.keys(error?.errors).map(key=>[key,error?.errors[key]?.message]))
    res.status(Object.values(errorMessage).length===0?500:400).send({
      result:"Fail",
      reason: Object.values(errorMessage).length===0 ? "Internal Server Error":errorMessage  
    })
  }
}
async function deleteRecord(req,res){
    try{
   let data = await Cart.findOne({_id:req.params._id})
   if(data){
    data.pic?.forEach(x=>{
      deletePic(x)
    })
    await data.deleteOne()
    res.send({
    result : "Done"
   })
   }
   else{
    res.status(404).send({
        result: "Fail",
        reason: "No Such Record Found"
    })
   }
 }
   catch(error){
    res.status(500).send({
       result: "Fail",
       reason: "Internal Server Error"
    })
  }
}
module.exports = {
    createRecord : createRecord,
    getRecord : getRecord,
    getSingleRecord : getSingleRecord,
    updateRecord : updateRecord,
    deleteRecord : deleteRecord,
    
}