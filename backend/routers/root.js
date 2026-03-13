const router = require('express').Router()

router.get('/',async (req,res)=>{
    res.sendFile(path.join(__dirname,'../../frontend/index.html'))
})
module.exports= router