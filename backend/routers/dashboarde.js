const router = require('express').Router()
const jwt = require('jsonwebtoken')
const {user_data} = require('../db/dashboarde')
const {get_user_balance} = require('../db/user.js')

router.get('/balance', async (req,res)=>{
    const auth = req.headers.authorization
    const token = auth.split(' ')[1]
    try{
        const id = jwt.verify(token,process.env.JWT_SECRET)
        const data = await get_user_balance(id.id)
        res.status(200).json(data)
    }
    catch(err){
        console.error(err)
        res.status(500).json({error: err.message})
    }
})

router.get('/dashboarde', async (req,res)=>{
    const auth = req.headers.authorization
    const token =  auth.split(' ')[1]
    
    try{
        const id = jwt.verify(token,process.env.JWT_SECRET)
        const data= await user_data(id.id)
        res.status(200).json(data)
        
    }
    catch(err){
        res.status(500).json({error: err.message})
        console.error(err)
    }
})
module.exports= router