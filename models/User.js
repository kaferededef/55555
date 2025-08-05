const mongoose = require("mongoose");

const userSchma = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    }
    ,
    email:{
        type:String,
    }
    ,
    password:{
        type:String,
    }
    ,
    age:{
        type:Number,
    }
    ,
})
module.exports = mongoose.model("user",userSchma)