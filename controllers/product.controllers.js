const Product = require("../models/product.models")
const deletePic = require("../helper/file-delete.helper")

async function createRecord(req,res){
   try{
    let data = new Product(req.body)
    if(req.files){
        data.pic = Array.from(req.files).map(x=>x.path)
    }
    await data.save()

    let finalData = await Product.findOne({_id:data._id})
          .populate("maincategory",["name"])
          .populate("subcategory",["name"])
          .populate("brand",["name"])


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
   let data = await Product.find().sort({_id: -1})
          .populate("maincategory",["name"])
          .populate("subcategory",["name"])
          .populate("brand",["name"])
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
   let data = await Product.findOne({_id:req.params._id})
          .populate("maincategory",["name"])
          .populate("subcategory",["name"])
          .populate("brand",["name"])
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
     if((req.files?.length === 0 && (!req.body.oldPics || req.body.oldPics?.length === 0))){
      res.status(400).send({
        result : "Fail",
        reason : {
          pic : "Please Select Atleast One Pic"
        }
      })
      return
     }

   let data = await Product.findOne({_id:req.params._id})
   if(data){
     data.name= req.body.name??data.name
     data.maincategory= req.body.maincategory??data.maincategory
     data.subcategory= req.body.subcategory??data.subcategory
     data.brand= req.body.brand??data.brand
     data.color= req.body.color??data.color
     data.size= req.body.size??data.size
     data.stock= req.body.stock??data.stock
     data.stockQuantity= req.body.stockQuantity??data.stockQuantity
     data.description= req.body.description??data.description
     data.basePrice= req.body.basePrice??data.basePrice
     data.discount= req.body.discount??data.discount
     data.finalPrice= req.body.name??data.name
     data.status= req.body.status??data.status
     await data.save()




     if(!req.body.oldPics || req.body.oldPics.length == 0) {
      let pics = [...data.pic]
      pics?.forEach(x=>{
         deletePic(x)
      })
      data.pic = []
     }

     if(req.body.oldPics && req.body.oldPics.length){
       let pics = [...data.pic]
      pics?.forEach(x=>{
        if(!req.body.oldPics?.includes(x))
         deletePic(x)
      })
      data.pic = req.body.oldPics
     }

     if(req.files){
        data.pic = data.pic.concat(Array.from(req.files).map(x=> x.path))
         
     }
    await data.save()

  let finalData = await Product.findOne({_id:data._id})
          .populate("maincategory",["name"])
          .populate("subcategory",["name"])
          .populate("brand",["name"])

    res.send({
    result : "Done",
    data: finalData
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
   let data = await Product.findOne({_id:req.params._id})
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