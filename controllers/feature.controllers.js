const Feature = require("../models/feature.models")


async function createRecord(req,res){
   try{
    let data = new Feature(req.body)
    await data.save()
    res.send({
        result:"Done",
        data:data
    })
   }
   catch(error){
   
    let errorMessage = {}
    if(error.keyValue)
        errorMessage['name'] = "Feature With This Name is Already Exists"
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
   let data = await Feature.find().sort({_id: -1})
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
   let data = await Feature.findOne({_id:req.params._id})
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
   let data = await Feature.findOne({_id:req.params._id})
   if(data){
     data.name= req.body.name??data.name
     data.icon= req.body.icon??data.icon
     data.shortDescription= req.body.shortDescription??data.shortDescription
     data.status= req.body.status??data.status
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

    let errorMessage = {}
    if(error.keyValue)
        errorMessage['name'] = "Feature With This Name is Already Exists"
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
   let data = await Feature.findOne({_id:req.params._id})
   if(data){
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