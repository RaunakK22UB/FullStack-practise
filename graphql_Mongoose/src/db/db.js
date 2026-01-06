const mongoose = require('mongoose')


const conectDb = async ()=>{
    try{
    await mongoose.connect('mongodb://localhost:27017/graphql');
    console.log("Mongodb is connected!!!!")
    }
    catch(e){
           console.log("Error occured!!!",e)
    }
}

module.exports = conectDb;