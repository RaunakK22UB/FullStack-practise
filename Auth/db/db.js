require('dotenv').config();
const mongoose = require('mongoose');


function mongodbConnection(){
mongoose.connect(process.env.mongodburi)
.then(()=>{
    console.log("Mongodb is connected successfully!!!")
})
.catch((e)=>{
    console.log(e)
})

}


module.exports = mongodbConnection;