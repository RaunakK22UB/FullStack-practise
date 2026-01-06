const express = require('express')
const dbconnection = require('./db/db')
const routers = require('./routes/route')
const app = express();

const PORT  = process.env.PORT || 5000;
app.use(express.json());
app.use('/books',routers)

dbconnection();
app.listen(PORT,()=>{
    console.log("Database is connected")
})