const e = require("cors");

const logger = {
    info: (message, meta = {}) =>{
        console.log(JSON.stringify({
            timestamp: new Date().toISOString(),
            level: 'info',
            message,
            ...meta,
        }));
    },
    error: (message, error = null, meta = {}) => {
        console.log(JSON.stringify(
            {
                timestamp: new Date().toISOString(),
                level: 'ERROR',
                message,
                error: error ? error.message : null,
                stack: error ? error.stack : null,
                ...meta,
            }
        
        ));
    },
    warn: (message, meta= {}) =>{
        console.log(JSON.stringify({
            timestamp: new Date().toISOString(),
            level: 'warn',
            message,
            ...meta,
        }));
    },
};




module.exports = logger;