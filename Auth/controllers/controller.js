require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../model/user')





async function registerController(req,res){
    try{
         const {name,email,password,role} = req.body;

         const thatUser = await User.findOne({email});

         if(thatUser){
            res.status(401).json({message:"User Already Exists!!!"})
         }
         
         const hashedPassword = await bcrypt.hash(password,10);

         const newUser = new User({
              name,
              email,
              password:hashedPassword,
              role
         })

         await newUser.save();
         res.status(201).json({message:"User Is registered successfully!!!", data:newUser})
        }
        catch(e){
            res.status(500).json({message:e})
        }



}




async function longinController(req,res){

     try{
         const {email,password} = req.body;

         const thatUser = await User.findOne({email});

         if(!thatUser){
            res.status(404).json({message:"wrong credentials!!!"})
         }
         
         const hashedPassword = await bcrypt.compare(password,thatUser.password);
         if(hashedPassword != true){
            res.status(404).json({message:"wrong credentials!!!"});
         }

         const token = jwt.sign(
            {
                userId:thatUser._id,
                role:thatUser.role,
            },
                process.env.screatekey
            ,{expiresIn:'1m'}
         )

         res.status(201).json({message:"User Is registered successfully!!!",token})
        }
        catch(e){
            res.status(500).json({message:e})
        }
    
}


module.exports = {longinController,registerController}