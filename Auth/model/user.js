const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{timestamp:true})


module.exports = mongoose.model('userauth',userSchema);