const express = require("express")

require("dotenv").config()
require("./utils/db-connect")
const Router = require("./routes/index.routes")

const app = express()
app.use(express.json())

app.use("/api",Router)

let port = process.env.PORT||8000
app.listen(port,()=>console.log(`Server is Running`))