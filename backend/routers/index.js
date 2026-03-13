const router = require('express').Router()
const jwt = require('jsonwebtoken')
const {login,register} = require('../db/index.js')

// /login

router.post('/login', async (req,res)=>{
    const {username,password} = req.body
    const id = await login(username,password)
    if(id){
        const token = jwt.sign({id},process.env.JWT_SECRET,{expiresIn: '1h'})
        res.status(200).json({token})
    }
    else{
        res.status(401).json({message: 'Invalid username or password'})
    }
})


router.post('/register',async (req,res)=>{
    const {username,password,name}=req.body
    const id= await register(username,password,name)
    if(id){
        res.status(201).json({message:'user registered successfully'})
    }
    else{
        res.status(401).json({message:'faild'})
    }
})

module.exports= router

