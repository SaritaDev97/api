import { Router } from "express";

import { getAllUsers, getUserByEmail, getBuscarNombre, postCrearUsuario, eliminarUsuario } from "../services/userServices.js";

const router = Router();

router.get('/', getAllUsers, getUserByEmail);

router.get('/buscarPorEmail/:email', getUserByEmail);

export default router;


router.get('/buscarPorNombre/:nombre', async (req, res) =>{
    const { nombre} = req.params;
    try {
        const allUsersByName = await getBuscarNombre(nombre);
        res.json(allUsersByName);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export const postCrearUsuario = async (nombre, documento, carnet, email, contrasenia) => {
    try{
        const query = `INSERT INTO usuarios
        (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
        VALUES ($1, $2, $3, $4, $5, 'N', null, 'A') RETURNING *;`

        const result = await pool.query(query, [nombre, documento, carnet, email, contrasenia]);

        return result.rows[0];

    } catch (err) {
        throw err;
    }
};

router.delete('/:id_usuario', async (req, res) =>{
    try{
        const {id_usuario} = req.params;

        const result = await eliminarUsuario(id_usuario);

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({ error: err.message});
    }
});