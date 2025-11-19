import express from 'express';
import {
  submitContact,
  getAllContacts,
  getContactById,
  deleteContact,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/auth.js';
import { contactValidation, validate } from '../middleware/validate.js';

const router = express.Router();

// 公开路由
router.post('/', contactValidation, validate, submitContact);

// 管理员路由（需要登录 + 管理员权限）
router.get('/', protect, admin, getAllContacts);
router.get('/:id', protect, admin, getContactById);
router.delete('/:id', protect, admin, deleteContact);

export default router;



