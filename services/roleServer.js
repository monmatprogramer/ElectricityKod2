const RoleModel = require('../models/roleModel');
const logger = require('../utils/logger');

class RoleService{
    async createRole(roleData){
        try {
            //Check validation of title of role
            //it only String and not emptt and CamalCase
            if(roleData.title === "" ||  typeof roleData.title != "string" || !roleData.title.match(/^[A-Z][a-zA-Z0-9]*$/) || roleData.title.trim().length === 0){ 
                logger.error('Role title is required and must be in CamelCase format.');
                return;
            }
            const role = new RoleModel();
            const result = await role.create(roleData);
            return result;
        } catch (error) {
            
        }
    }
}




module.exports = RoleService;

