require("dotenv").config()

const connenctToDb = require('./src/config/database')
const app = require("./src/app")

connenctToDb()

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})