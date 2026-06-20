// MIDDLEWARES DE AUTENTICACION JWT
// VERIFICAA QUE EL CLIENTE ENVIE TOKEN VALIDO
// EN EL HEADER : AUTORIZACIOB: BEARRER <TOKEN>
// // SI ES VALIDO , ABJUNTA EL USURIO DECODIFICADO REQ.USER
// // Y PERMITE CONTINUAR  AL CONTROLADOR 

/* Es la carpeta que almacena las funciones de control de acceso de la aplicación. 
Su objetivo es interceptar las peticiones de los usuarios para 
verificar si tienen un token válido antes de dejarlos entrar a las rutas privadas del sistema." */

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

    try{
        // leler el header de autorizacion

        const authHeader = req.headers.authorization;

        //2. validar que exista y tenga formato  "Bearer <token>"

        if(!authHeader || !authHeader.startsWith('Bearer')){
            return res.status(401).json({error: 'Token invalido o expirado'})
            
        }

        //3. extraer el token)(quitar la palabra Beare)

        const token = authHeader.split(' ')[1];
        
        //4. verificar y decodificar el token con la clave secreta

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //5. guardar los datos del usurio en el reques para usarlo  en el controlador

        req.user = decoded;

        //6. cotinuar a la siguiente funcion que viene siendo el controlador 

        next();



    }catch(error){

        // si el token espiro o es invalido
         return res.status(403).json({error: 'Token invalido o expirado'})
    }
    
}

module.exports = authMiddleware;