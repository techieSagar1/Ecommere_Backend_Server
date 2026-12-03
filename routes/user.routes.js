const  UserRouter = require("express").Router()
const {
    createRecord,
    getRecord,
    getSingleRecord,
    updateRecord,
    deleteRecord,
    login
} = require("../controllers/user.controllers")

UserRouter.post("",createRecord)
UserRouter.get("",getRecord)
UserRouter.get("/:_id",getSingleRecord)
UserRouter.put("/:_id",updateRecord)
UserRouter.delete("/:_id",deleteRecord)
UserRouter.post("/:_id",login)

module.exports = UserRouter