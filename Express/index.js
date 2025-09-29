
const express = require('express');
const connectDB = require('./db/db');
const cors = require('cors');
const app = express();

app.use(cors(
    origin = '*',
    methods = ['GET', 'POST', 'PUT', 'DELETE'],
    credentials = false
));

app.use(express.json());

app.use('/api/users', require('./routes/user'));

connectDB().then(() => {
    app.listen(3000, () => 
        {
        console.log('Servidor iniciado en el puerto 3000');
    });
})
