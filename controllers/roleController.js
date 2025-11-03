const RoleService = require('../services/roleServer');
const logger = require('../utils/logger');

class RoleController {
    async createRole(req, res) {
        try {
            const roleServices = new RoleService();

        } catch (error) {

        }
    }
    async getRolesById(req, res) {
        try {
            console.log('Get Roles By ID Controller');
            const roleServer = new RoleService();
            await roleServer.getRolesById(1);
        } catch (error) {

        }
    }

    async getAllRoles(req, res) {
        try {
            const roleService = new RoleService();
            const roles = await roleService.getAllRoles(); // Assuming RoleService has a getAllRoles method
            logger.info('Roles retrieved successfully',{path: req.originalUrl, method: req.method});
            res.status(200).json({
                success: true,
                message: 'Roles retrieved successfully',
                data: roles,
                timestamp: new Date().toISOString()
            });

        } catch (error) {
            logger.error(`RoleController getAllRoles Error: ${error.message}`);
            res.status(500).json({
                success: false,
                timestamp: new Date().toISOString(),
                status: 500,
                error: "Internal Server Error",
                message: error.message || "An unexpected error occurred while fetching roles.",
                path: req.originalUrl
            });
        }
    }
}


module.exports = RoleController;
