const pool = require('./connect.js')

async function login(username,password){
    const client= await pool.connect()
    try{
        const id= await client.query(`
            select id from users 
            where username='${username}' and password = '${password}'`)
        return id.rows[0]
    }
    catch(err){
        console.error('Error login user:', err)
    }
    finally{
        client.release()
    }
}

async function register(username,password,name){
    const client= await pool.connect()
    try{
        const id= await client.query(`insert into users (
            username,password,name) values ($1,$2,$3) returning id`,[username,password,name])
        return id.rows[0].id
    }
    catch(err){
        console.error('Error registering user:', err)
    }
    finally{
        client.release()
    }
}

module.exports= {login, register}