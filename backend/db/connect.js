const path = require('path')
const {Pool} = require('pg')

require('dotenv').config({
    path: path.resolve(__dirname,'dev.env'),
    override: true
})

const pool = new Pool({
    user:process.env.username,
    host:process.env.host,
    database:process.env.database,
    password:process.env.password,
    port:process.env.port
})

module.exports= pool