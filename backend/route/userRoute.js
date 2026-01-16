import express from 'express';
import { register, verify,verifyLink, login } from "../controller/userController.js";

const router = express.Router();

router.post('/register',register);
router.get('/verify/:id',verifyLink);
router.post('/verify',verify);
export default router;