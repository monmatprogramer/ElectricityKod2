const {getPool, sql} = require('../config/database');
const logger = require('../utils/logger');
class roleModel{
    async create(roleData){
        const pool = await getPool();
        try {
            const result = await pool
                .request()
                .input('title',sql.NVarChar, roleData.title)
                .query(`
                    INSERT INTO roles (title)
                    OUTPUT INSERTED.*
                    VALUES (@title)
                `);
                logger.info('Role created successfully',{roleId: result.recordset[0].id});

        } catch (error) {
            logger.error('Error creating role:', error,{roleData});
            throw error;
        }
    }
}

module.exports = roleModel;