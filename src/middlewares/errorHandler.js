// MIDDLEWARE GLOBAL
// captura cuaalquier error no controlado 
// y responde con un json limpio
// y se monta al final  de app,js (despues de todas las rutas)

const errorHandler = (err, req, res, next) => {

    console.error("ERROR:", err.message);

    // si el error viene de prima (ej: registro duplicado)
    
    if(err.code === 'P2002'){
        return res.status(409).json({
            error: "El registro ya existe (campo duplicado)"
        })
    }

    // error generico

    res.status(err.status || 500).json({

        error: err.message || 'error interno del servidor'
        
    })
}

module.exports = errorHandler;
