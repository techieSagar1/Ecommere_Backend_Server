const Faq = require("../models/faq.models")


async function createRecord(req,res){
   try{
    let data = new Faq(req.body)
    await data.save()
    res.send({
        result:"Done",
        data:data
    })
   }
   catch(error){
   
    let errorMessage = {}
    if(error.keyValue)
        errorMessage['question'] = "Faq With This Question is Already Exists"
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
   let data = await Faq.find().sort({_id: -1})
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
   let data = await Faq.findOne({_id:req.params._id})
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
   let data = await Faq.findOne({_id:req.params._id})
   if(data){
     data.question= req.body.question??data.question
     data.answer= req.body.answer??data.answer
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
        errorMessage['name'] = "Faq With This Name is Already Exists"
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
   let data = await Faq.findOne({_id:req.params._id})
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