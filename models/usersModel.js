const {getPool, sql} = require('../config/database');
const logger = require('../utils/logger');
class UsersModel {
    async create(userData){
       const pool = await getPool();
       try {
        const result = await pool.request()
            .input()
       } catch (error) {
        
       }
    }
}


module.exports = UsersModel;