const mongoose = require('mongoose')

async function dbconnection(){
 await mongoose.connect('mongodb+srv://raunakanita26_db_user:raunak26testing@cluster0.o0qfyz9.mongodb.net/')
.then(()=>{console.log("Mongodb is connected successfully!!!")})
.catch((e)=>{
    console.log(e)
})

}

module.exports = dbconnection;