const prisma = require('../config/prismaClient');
const logger = require('../utils/logger');
class RoleModel{
    /**
     * Creates a new role in the database.
     * @param {object} roleData - The data for the new role.
     * @param {string} roleData.title - The title of the role.
     */
    async create(roleData){
        try {
            // Check if a role with the same title already exists.
            const existingRole = await prisma.role.findFirst({
                where: {
                    title: roleData.title
                }
            });

            if (existingRole) {
                throw new Error('Role with this title already exists.');
            }

            const newRole = await prisma.role.create({
                data: roleData
            });
            logger.info(`Role created with ID: ${newRole.role_id}`);
            return newRole;
        } catch (error) {
            logger.error("Error creating role:", error, {roleData});
            if(error.code === 'P2002'){
                throw new Error('Role with this title already exists.');
            }
            throw error;
        }
    }
    
    // Find by ID
    async getById(roleId){
        //get id roleId.role_id
        //check validation
        if(
            !roleId.role_id || 
            roleId.role_id === "" || 
            typeof roleId.role_id  == "string" ||
            !typeof roleId.role_id  == "number"
        ){
            throw new Error('Role ID is required or invalid.');
        }
        //existing or not
        const existOrNot = await prisma.role.findFirst({
            where:{
                role_id: roleId.role_id
            }
        });
        console.log('Exist or Not:', existOrNot);
        if(!existOrNot){
            logger.error("Role not found with ID:", roleId.role_id);
            return;
        }
        //return result
        return existOrNot;
    }
    async getAll(){
        try {
            const roles = await prisma.role.findMany();
            return roles;
        } catch (error) {
            logger.error("Error fetching all roles:", error.message);
            throw error;
        }
    }
}

module.exports = RoleModel;