import { Router } from "express";
import { validationRequest } from "@/middlewares/validationRequest";
import * as userController from "@/modules/user/user.controller";
import {
	createUserSchema,
	updateUserSchema,
} from "@/modules/user/user.validation";

export const userRoutes = Router();

userRoutes.post(
	"/",
	validationRequest(createUserSchema),
	userController.createUser,
);
userRoutes.get("/", userController.getAllUsers);

userRoutes.get("/:id", userController.getUserById);
userRoutes.patch(
	"/:id",
	validationRequest(updateUserSchema),
	userController.updateUser,
);
userRoutes.delete("/:id", userController.deleteUser);
userRoutes.get("/:id/details", userController.getUserById);
