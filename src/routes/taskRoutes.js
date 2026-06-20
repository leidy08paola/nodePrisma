
const express = require('express');
const router = express.Router();
const authMiddleware = require('./middlewares/authMiddleware');

const { createTask, getTasks, getTaskById, updateTask, deleteTask  } = require('./controller/taskController');

// SWAGGER


router.post('/', authMiddleware, createTask);

//swagger 
router.get('/', authMiddleware, getTasks);


/* se agregan los taks y queda pendiente
trabajo en clase */