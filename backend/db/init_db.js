const pool = require('./connect.js')


async function create_db(){
    const client = await pool.connect()
    try{
       await client.query(`create table if not exists users(
            id serial primary key,
            username varchar(50) unique not null,
            password varchar(50) not null,
            name varchar(50) not null
            )`)

        await client.query(`CREATE TABLE if not exists transactions (
            id SERIAL PRIMARY KEY,
            sender_id INT REFERENCES users(id),
            receiver_id INT REFERENCES users(id),
            amount NUMERIC(15,2) NOT NULL,
            type VARCHAR(20) NOT NULL,
            status VARCHAR(20) DEFAULT 'completed',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`)
        console.log('ssss')
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}

// create_db()


async function m(){
    const client = await pool.connect()
    try{
       const data = await client.query(`select * from users`)
       console.log(data.rows)
    }
    catch(err){
        console.error(err)
    }
    finally{
        client.release()
    }
}
// m()