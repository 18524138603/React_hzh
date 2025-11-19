import express from 'express';
import { register, login, getMe, updateMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { registerValidation, loginValidation, validate } from '../middleware/validate.js';

const router = express.Router();

// 公开路由
router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);

// 受保护路由（需要登录）
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

export default router;



