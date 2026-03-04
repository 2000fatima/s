import {Router} from "express";
import authoriz from "../middlewaress/auth.middleware.js";
import {getUser, getUsers} from "../controllers/user.controller.js";
const userRoutes = Router();
userRoutes.get('/', authoriz,getUsers);
userRoutes.get('/:id',getUser)

userRoutes.post('/',(req, res) =>res.send({title:'CREATE new user'}))

userRoutes.put('/:id',(req, res) =>res.send({title:'UPDATE user'}))

userRoutes.delete('/:id',(req, res) =>res.send({title:'DELETE users'}))

export default userRoutes;