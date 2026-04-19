import express, { Router } from 'express';
import { getOtherUser, login, logout, register, checkAuth } from '../controllers/userController.js';
import isAuthenticated from '../middlewere/isAuthenticated.js';
const router=express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/").get(isAuthenticated,getOtherUser);
router.route("/check").get(isAuthenticated, checkAuth);

export default router;