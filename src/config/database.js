const mongoose = require("mongoose") 

function connenctToDb(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connect to DB")
    })
}

module.exports = connenctToDb

