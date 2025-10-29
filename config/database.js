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


console.log(dbConfig)


