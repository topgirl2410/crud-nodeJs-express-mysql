import express from 'express';

// Initialization
const app = express();

// Settings
app.set('port', process.env.PORT || 3000);

// Middlewares


// Routes


// Public Files


// Run Server
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});