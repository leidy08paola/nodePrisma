
// controlador de autenticacion 
// maneja el registro de usuarios y el login
// usa bcrypt para encriptar las contraseñas
// para generar tokes de seccion

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

// REAGISTRO DE USUARIO (POST / API AUTH / REGISTER)

const register = async (req, res , next) => {

    try {
        const {email, password , name} = req.body;

        //1.validar que no este vacios los campos oblogatorios

        if (!email || !password || !name) {
            return res.status(400).json({message: 'Todos los campos son obligatorios'});
        }
      //2. Verificar si el email existe

      const existinUser = await prisma.user.findUnique({
          where: { email}
      })
      if (existinUser) {
          return res.status(400).json({message: 'El email ya existe'});

      }
      //3 Hashear la contraseña (10 saltos es un buen balance )

      const hashedPassword = await bcrypt.hash(password, 10); 

      //4. Crear el usuario 

      const user = await prisma.user.create({
          data:{
            email,
            password: hashedPassword,
            name,
          },

          select: {
            id: true,
            email: true,
            name: true,
            createdAt: true,
            updatedAt: true,
          }
      });

      res.status(201).json({
        message: 'Usuario creado correctamente',
        user,
      });

    } catch (err) {
        console.error("Error:",err);
        next(err);
        
    }
    
};

// inicio de sesion  (post /api/auth/login)

const login = async (req, res, next) => {

    try {
        const { email, password } = req.body;

        //1. validacion de campos

        if (!email || !password) {
            return res.status(400).json({message: 'Todos los campos son obligatorios'});
        }

        //2. Verificar si el email existe

        const user = await prisma.user.findUnique({
            where: { email}
        })
        if (!user) {
            return res.status(401).json({error: 'Usuario o contraseña incorrectos'});

        }

        //3. comparar contraseña ingresa

        const isValid = await bcrypt.compare(password, user.password);
        if(!isValid) {
            return res.status(401).json({error: 'Usuario o contraseña incorrectos'});
        }

        //4. Generar token Jwt
        // Payload solo datos no sensibles (id,email)

        const token =jwt.sign({
            userId: user.id,
            email: user.email
        }, process.env.JWT_SECRET,
         {
            expiresIn:process.env.JWT_EXPIRES_IN
        }
        );

        //5. responder con el token y datos del usuario

        res.json({
            message: 'Inicio de sesion exitoso',
            token,
            user:{
                id: user.id,
                email: user.email,
                name: user.name
            }

        })
    }catch (err) {
        
        next(err);

    }
}

// PERFIRL DEL USUARIO (GET / api/auth/me)
// requiere token valido .obtiene datos de l usuarrio
// auntenticado usando el Id decodificado de JWT

const  getProfile = async (req, res, next) => {
    try {

        const user = await prisma.user.findUnique({
            where: {id: req.user.userId},
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true
            }
            
            
        });
        if(!user){

            return res.status(404).json({
                error: 'Usuario no encontrado'
            })
        }

        res.json({
            user
        })
        
    } catch (err) {
        next(err);
        
    }
};

module.exports = { register , login, getProfile};