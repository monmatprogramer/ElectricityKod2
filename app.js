const roleModel = require('./models/roleModel');

(async() =>{
    const roleM = new roleModel();
    const newRole = await roleM.create({title: 'Admin'});
})();
