import express from 'express';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// Initialization
const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

// Settings
app.set('port', process.env.PORT || 3000);
app.set('views', join(__dirname, 'views'));

// Middlewares


// Routes


// Public Files


// Run Server
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});