require('dotenv').config();
const express = require('express')
const app = express()
const homeRoute  = require('./routes/home-routes');
const adminRoute  = require('./routes/admin-routes');
const mongodbConnection  = require('./db/db');
const authRoute = require('./routes/auth-routes')
const {authmiddleware,roleMidlleware} = require('./middleware/authMiddleware')



mongodbConnection();

app.use(express.json())

app.use('/app/home',authmiddleware,roleMidlleware,homeRoute);
app.use('/app/admin',adminRoute);
app.use('/app/auth',authRoute);

app.listen(process.env.PORT,()=>{
    console.log("Server Is running on 5000")
})