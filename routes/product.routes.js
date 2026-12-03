const  ProductRouter = require("express").Router()
const {productUploader} = require("../middleware/file-uploader.middleware")
const {
    createRecord,
    getRecord,
    getSingleRecord,
    updateRecord,
    deleteRecord,
} = require("../controllers/product.controllers")

ProductRouter.post("",productUploader.array('pic'),createRecord)
ProductRouter.get("",getRecord)
ProductRouter.get("/:_id",getSingleRecord)
ProductRouter.put("/:_id",productUploader.array('pic'),updateRecord)
ProductRouter.delete("/:_id",deleteRecord)

module.exports = ProductRouter