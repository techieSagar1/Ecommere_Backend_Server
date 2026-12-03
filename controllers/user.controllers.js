const User = require("../models/user.models")
const passwordValidator = require('password-validator');
const bcrypt = require("bcrypt")

var schema = new passwordValidator();

// Add properties to it
schema
.is().min(8)                                    // Minimum length 8
.is().max(100)                                  // Maximum length 100
.has().uppercase(1)                              // Must have least uppercase letters
.has().lowercase(1)                              // Must have least lowercase letters
.has().digits(1)                                // Must have at least 1 digit
.has().symbols(1)                                // Must have at least 1 special character
.has().not().spaces()                           // Should not have spaces
.is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values

async function createRecord(req,res){
   if(schema.validate(req.body.password)){
   bcrypt.hash(req.body.password,12,async(error,hash)=>{
    if(error){
      res.status(500).send({
      result : "Fail",
      reason: "Internal Server Error"
      })
    }
    else{

      try{
    let data = new User(req.body)
    data.password = hash
    data.role = "Buyer"
    await data.save()
    res.send({
        result:"Done",
        data:data
    })
   }
   catch(error){
   
    let errorMessage = {}
    if(error.keyValue){
      if(error.keyValue['username'])
        errorMessage['username'] = "User With This UserName is Already Exist"
     else
    errorMessage['email'] = "User With This Email Address is Already Exist"
    }
     else 
        errorMessage = Object.fromEntries(Object.keys(error?.errors).map(key=>[key,error?.errors[key]?.message]))
    res.status(Object.values(errorMessage).length===0?500:400).send({
      result:"Fail",
      reason: Object.values(errorMessage).length===0 ? "Internal Server Error":errorMessage  
    })
   }
      
    }
   })
   }
   else{
    res.send({
      result: "Fail",
      reason:{
      password: schema.validate(req.body.password,{details: true}).map(x=>x.message?.replaceAll("string","Password")).join(", ")
      }
    })
   }

   
}
async function getRecord(req,res){
   try{
   let data = await User.find().sort({_id: -1})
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
   let data = await User.findOne({_id:req.params._id})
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
   let data = await User.findOne({_id:req.params._id})
   if(data){
     data.name= req.body.name??data.name
     data.username= req.body.username??data.username
     data.email= req.body.email??data.email
     data.phone= req.body.phone??data.phone
     data.role= req.body.role??data.role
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
   if(error.keyValue){
      if(error.keyValue['username'])
        errorMessage['username'] = "User With This UserName is Already Exist"
     else
    errorMessage['email'] = "User With This Email Address is Already Exist"
    }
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
   let data = await User.findOne({_id:req.params._id})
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

async function login(req,res){
   try{
   let data = await User.findOne({
    $or:[
      {username: req.body.username},
      {email: req.body.username}
    ]
   })

   if(data && await bcrypt.compare(req.body.password,data.password)){
    res.send({
    result : "Done",
    data:data
   })
   }
   else{
    res.status(404).send({
        result: "Fail",
        reason: "Username or Password is Invalid"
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
    login:login
    
}