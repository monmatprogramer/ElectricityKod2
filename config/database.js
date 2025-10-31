const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    pool:{
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    },
    options: {
        encrypt: false,
        trustServerCertificate: true,
        connectTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT),
        requestTimeout: parseInt(process.env.DB_REQUEST_TIMEOUT),
    }

}


let poolPromise;


const getPool = async() =>{
    
    if(!poolPromise){
        poolPromise = new sql.ConnectionPool(dbConfig)
            .connect()
            .then(pool => {
                console.log('Connected to MSSQL');
                return pool;
            })
            .catch(err => {
                console.log('Database Connection Failed! Bad Config: ', err);
                process.exit(1);
            })
    }
    return poolPromise;
}


process.on('SIGINT', async() =>{ // Single Interrupt 
    try {
        const pool = await poolPromise;
        if(pool){
            await pool.close();
            console.log('Database connection pool closed');
        }
        process.exit(0);// Successful exit
        
    } catch (error) {
        console.error('Error closing database connection pool:', error);
        process.exit(1); // Exit with failure
    }
});

// IIEF 
// (async() => {
//     try {
//         const pool = await getPool();
//         console.log('Database pool is ready to use');
//     } catch (error) {
//         console.error('Error initializing database pool:', error);
//     }
// })()

module.exports ={
    sql,
    getPool
}