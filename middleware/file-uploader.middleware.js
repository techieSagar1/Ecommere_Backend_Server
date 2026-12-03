const multer = require("multer")

function generateUploader(folder){
   

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/'+folder)
  },
  filename: function (req, file, cb) {
   
      cb(null, Date.now()+"_"+file.originalname )
  
  }
})
return multer({ storage: storage })
}

module.exports = {
    maincategoryUploader: generateUploader("maincategory"),
    subcategoryUploader : generateUploader("subcategory"),
    productUploader : generateUploader("product"),
    brandUploader : generateUploader("brand"),
}