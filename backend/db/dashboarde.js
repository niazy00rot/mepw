const pool = require('./connect.js')



async function user_data(id){
    const client = await pool.connect()
    try{
        const data= await client.query(`select username,name from users where id = '${id.id}'`)
        return data.rows
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}
module.exports = {user_data}