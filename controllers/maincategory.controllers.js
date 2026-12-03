const Maincategory = require("../models/maincategory.models")
const deletePic = require("../helper/file-delete.helper")

async function createRecord(req,res){
   try{
    let data = new Maincategory(req.body)
    if(req.file){
        data.pic = req.file.path
    }
    await data.save()
    res.send({
        result:"Done",
        data:data
    })
   }
   catch(error){
    if(req.file){
        deletePic(req.file.path)
    }
    let errorMessage = {}
    if(error.keyValue)
        errorMessage['name'] = "Maincategory With This Name is Already Exists"
    else 
        errorMessage = Object.fromEntries(Object.keys(error?.errors).map(key=>[key,error?.errors[key]?.message]))
    res.status(Object.values(errorMessage).length===0?500:400).send({
      result:"Fail",
      reason: Object.values(errorMessage).length===0 ? "Internal Server Error":errorMessage  
    })
   }
}
async function getRecord(req,res){
   try{
   let data = await Maincategory.find().sort({_id: -1})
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
   let data = await Maincategory.findOne({_id:req.params._id})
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
   let data = await Maincategory.findOne({_id:req.params._id})
   if(data){
     data.name= req.body.name??data.name
     data.status= req.body.status??data.status
     await data.save()
     if(req.file){
         deletePic(data.pic)
         data.pic = req.file.path
         await data.save()
     }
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
    if(req.file){
        deletePic(req.file.path)
    }
    let errorMessage = {}
    if(error.keyValue)
        errorMessage['name'] = "Maincategory With This Name is Already Exists"
    else 
        errorMessage = Object.fromEntries(Object.keys(error?.errors).map(key=>[key,error?.errors[key]?.message]))
    res.status(Object.values(errorMessage).length===0?500:400).send({
      result:"Fail",
      reason: Object.values(errorMessage).length===0 ? "Internal Server Error":errorMessage  
    })
  }
}
async function deleteRecord(req,res){
    try{
   let data = await Maincategory.findOne({_id:req.params._id})
   if(data){
    deletePic(data.pic)
    await data.deleteOne()
    res.send({
    result : "Done",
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