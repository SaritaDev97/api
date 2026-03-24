import { json } from "express";
import { pool } from "../services/db.js";

export const getAllUsers = async (req, res) => {
    try{
        const result = await pool.query('SELECT * FROM usuarios');

        res.json(result.rows);
    } catch (err){
        console.error("EROOR REAL",err);
        res.status(500).json({error: err.message })
    }
};

export const getUserByEmail = async (req, res) =>{
    const { email } = req.params;
    try {
        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        res.json(result.rows);
    } catch (err){
        res.status(500).json({error: err.message });
    }
};

export const getBuscarNombre = async (nombre) =>{
    const buscar = `%${nombre}%`

    const result = await pool.query(
        "SELECT * FROM  usuarios where nombre like $1",[buscar]
    );

    return result.rows;
};

export const actualizarUsuario = async (usuario) =>{
    const query = `UPDATE usuarios
                    SET nombre=$1,
                        documento=$2
                        carnet=$3
                        email=$4
                        contrasenia=$5,
                    WHERE id_usuario=$6
                    RETURNING *;`;

    try{
        const result = await pool.query(query, usuario);

        if(result.rowCount === 0) return result.status(404).json({ message: 'usuario no encontrado'});

        res.json(result.rows[0]);
    
    } catch (err) {
        res.status(500).json({error: err.message});
}
};

export const eliminarUsuario = async (id_usuario) =>{
    try{
        const usuarioAEliminar = await pool.query('SELECT * FROM usuarios WHERE id_usuario=$1',[id_usuario]);

        if (usuarioAEliminar.rowCount === 0) throw new Error('Usuario no encontrado');

        const result = await pool.query ('DELETE FROM usuarios WHERE id_usuario=$1', [id_usuario]);

        return { message: 'Usuario eliminado correctamente', usuario: usuarioAEliminar.rows[0] };
        
    } catch (err) {
        return { error: err.message};
    }
};

