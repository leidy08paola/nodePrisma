// CONFIGURACION CENTARL DEL EXPRESS

// aqui montamos todos los middlewares globales
// rutas , doc y manejar  de errores

const express = require('express');
const morgan = require('morgan');
// Swagger
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

//1. morgan : logger de peticiones http en consola 
// Formato devuelve o muestra el metodo ruta status , tiempo  y tamaño dela peticion 

app.use(morgan('dev'));

//2. parcear el body y las peeticiones 

app.use(express.json());

//3. swager 

//4 Rutas de la api 
app.use('/api/auth', authRoutes);
app.use('/api/task', taskRoutes);

//5. ruta de prueva 
app.get('/', (req, res) => {
  res.json({
    message: 'Api Auth taks  is Working',
    docs: 'Swagger'
  });
});

//6. Middleare  de errores siempre al final

app.use(errorHandler);

module.exports = app;