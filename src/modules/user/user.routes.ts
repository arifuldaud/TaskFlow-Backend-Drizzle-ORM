import { Router } from "express";
import * as userController from "./user.controller"
import { validationRequest } from '../../middlewares/validationRequest';
import { createUserSchema, updateUserSchema } from './user.validation';

export const userRoutes = Router()

userRoutes.post("/",validationRequest(createUserSchema),userController.createUser)
userRoutes.get("/",userController.getAllUsers)

userRoutes.get("/:id",userController.getUserById)
userRoutes.patch("/:id",validationRequest(updateUserSchema),userController.updateUser)
userRoutes.delete("/:id",userController.deleteUser)