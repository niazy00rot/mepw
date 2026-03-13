const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname,'..','frontend')))

const root_router= require('./routers/root.js')
const index_router= require('./routers/index.js')
const dash_router= require('./routers/dashboarde.js')
const tran_router= require('./routers/transaction.js')

app.use('/',root_router)
app.use('/',index_router)
app.use('/',dash_router)
app.use('/',tran_router)

const port =3001
app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})