//import exprss
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 3000;
const roleRoutes = require('./routes/roleRoutes');

// TO use helmel
app.use(helmet());


app.get('/health', (req,res) =>{
    res.status(200).json({
        success: true,
        message: 'Server is healthy',
        timestamp: new Date().toISOString(),
        env: process.env.NODE_ENV || 'development'
    });
});
app.use('/api/roles', roleRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    
});

module.exports = app;

