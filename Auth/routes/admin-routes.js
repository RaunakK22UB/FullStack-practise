const express = require('express')

const router = express.Router();


router.get('/adminroute',()=>{
    res.json({message:"Welcome To Admin Page"})
})

module.exports = router