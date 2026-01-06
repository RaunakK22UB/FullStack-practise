const mongoose = require('mongoose')


const bookSchema = mongoose.Schema({
    title:{
       type:String,
       required:[true,"Book title is required"],
       trim:true,
       maxLength:[100,"Book title can mnot be more then 100 characters "]
    },
    author:{
          type:String,
          trim:true,
          required:[true,"Author name  is required"],
    },
    year:{
           type:Number,
           required:true,
    },
    createdAt:{
       type:Number,
       default:Date.now,
    },
})

module.exports = mongoose.model('book',bookSchema)