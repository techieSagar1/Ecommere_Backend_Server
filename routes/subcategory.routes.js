const  SubcategoryRouter = require("express").Router()
const {subcategoryUploader} = require("../middleware/file-uploader.middleware")
const {
    createRecord,
    getRecord,
    getSingleRecord,
    updateRecord,
    deleteRecord,
} = require("../controllers/subcategory.controllers")

SubcategoryRouter.post("",subcategoryUploader.single('pic'),createRecord)
SubcategoryRouter.get("",getRecord)
SubcategoryRouter.get("/:_id",getSingleRecord)
SubcategoryRouter.put("/:_id",subcategoryUploader.single('pic'),updateRecord)
SubcategoryRouter.delete("/:_id",deleteRecord)

module.exports = SubcategoryRouter