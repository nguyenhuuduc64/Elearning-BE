import express from "express";

import { UserController } from "./../../controller/User.controller";
import { AuthController } from "../../controller/Auth.controller";
import { Router } from "express";

const router = Router()
router.post('/login', AuthController.login);
router.get('/', UserController.getAllUsers);
router.post('/register', UserController.createUser);
router.put('/:id', UserController.updateUser);
router.delete('/:id', UserController.deleteUser);

export default router;