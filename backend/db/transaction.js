const pool = require('./connect.js')
const {get_user_balance,get_user_id_by_email} = require('./user.js')


async function deposit(receiver_id,amount,type){
    const client= await pool.connect()
    try{
        const id = await client.query(`insert into transaction (sender_id,receiver_id,amount,type) values (1,$1,$2,$3) returning id`,[receiver_id,amount,type])
        return id.rows[0].id
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}

async function get_user_transactions(id){
    const client = await pool.connect()
    try{
        const transactions = await client.query(`select * from transaction where sender_id = '${id}' or receiver_id = '${id}'`)
        return transactions.rows[0]
    }
    catch(err){
        console.error( err)
    }
    finally{
        client.release()
    }
}


async function add_transaction(sender_id,receiver_email,amount,type){
    const client = await pool.connect()
    try{
        const sender_balance = await get_user_balance(sender_id)
        if(sender_balance>=amount){
            const receiver_id = await get_user_id_by_email(receiver_email)
            const id = await client.query(`insert into transaction (sender_id,receiver_id,amount,type) values ($1,$2,$3,$4) returning id`,[sender_id,receiver_id,amount,type])
            return id.rows[0].id
        }
        else{
            return 0
        }
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}

module.exports = {get_user_transactions,add_transaction,deposit}

