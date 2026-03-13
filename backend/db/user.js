const pool = require('./connect.js')

async function get_user_balance(id){
    const client = await pool.connect()
    try{
        const data= await client.query(`Select COALESCE(SUM(
            CASE
            WHEN receiver_id= $1 THEN amount
            WHEN sender_id= $1 THEN -amount
            END
            ),0) AS balance
            FROM transactions 
            WHERE sender_id = $1 OR receiver_id = $1`,[id.id])
        return data.rows
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}

async function get_user_id_by_email(email){
    const client = pool.connect()
    try{
        const id = await client.query(` select id from users where email = $1`,[email])
        return id.rows[0].balance
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}

module.exports={get_user_balance,get_user_id_by_email}
