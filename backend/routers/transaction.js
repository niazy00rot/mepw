const router = require('express').Router()
const jwt = require('jsonwebtoken')
const {get_user_transactions,add_transaction,deposit} = require('../db/transaction.js')



router.post('/deposit', async (req,res)=>{
    const {amount,type}= req.body
    const auth = req.headers.authorization
    const token = auth.split(' ')[1]
    try{
        const id = jwt.verify(token, process.env.JWT_SECRET)
        const v = deposit(id.id, amount, type)
        res.status(201).json({message:'successfull transaction'})
    }
    catch(err){
        console.error(err)
        res.status(401).json({message:'faild'})
    }
})

// router.post('/send', async(req,res)=>{
//     const {receiver_email,amount,type}= req.body
//     const auth = req.headers.authorization
//     const token = auth.split(' ')[1]
//     try{
//         const id = jwt.verify(token,process.env.JWT_SECRET).id
//         const x = add_transaction(id,receiver_email,amount,type)
//         if(x===null){
//             res.status(301).json("no balance")
//         }
//         else{
//             res.status(201).json({message:'transaction successfully'})
//         }
//     }
//     catch(err){
//         console.error(err)
//         res.status(401).json({message:'faild'})
//     }
// })



// router.post('/receiv', async(req,res)=>{
//     const {receiver_email,amount,type}=req.body
// })

module.exports= router