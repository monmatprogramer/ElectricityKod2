const validatorRole = (req,res, next) =>{
    //Get from req.body to check validation
    const { title } = req.body;
    //Place to collect errors
    //Check validation
    if(
        title === "" ||
        title.trim().length === 0 ||
        typeof title != "string" ||
        !title.match(/^[A-Z][a-zA-Z0-9]*$/)

    ){
    
        return res.status(400).json({
            success: false,
            message: 'Role title is required and must be in CamelCase format.'
        });
    }

    next();
}


module.exports = {validatorRole};