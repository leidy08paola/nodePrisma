const prisma = require('../config/prisma');

// crear Tarea

const createTask = async (req, res, next) => {
    try{
        const {title, description} = req.body;
        const userId = req.user.id;

        if(!title){
            return res.status(400).json({
                message: 'El titulo es requerido'
            })
        }

        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId
                }
        
            
            
        })

        res.status(201).json({
            message: 'Tarea creada',
            task
        })
    } catch (error){
        
    }

}

//Listar las taareas

const getTasks = async (req, res, next) => {
    
}

// obtener una tarea por id  find findFirst

const getTaskById = async (req, res, next) => {
    
}

// Eliminar 
 const deleteTask = async (req, res, next) => {
     
 }

 module.exports = {
    createTask,
    getTasks,
    getTaskById,
    deleteTask
   
 }