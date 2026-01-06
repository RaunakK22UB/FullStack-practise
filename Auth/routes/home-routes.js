const express = require('express')

const router = express.Router();


router.get('/',(req,res)=>{
    res.json({message:"Welcome To Home Page"})
})

module.exports = router