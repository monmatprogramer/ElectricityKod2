const express = require("express");
const router = express.Router();
const RoleController =  require("../controllers/RoleController");

const ob = new RoleController();


// router.post("/api", RoleController.createRole);
router.get("/:id", ob.getRolesById);
router.get("/", ob.getAllRoles);



module.exports = router;