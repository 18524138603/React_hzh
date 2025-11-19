import express from 'express';
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { projectValidation, validate } from '../middleware/validate.js';

const router = express.Router();

// 公开路由
router.get('/', getAllProjects);
router.get('/:id', getProjectById);

// 受保护路由（需要登录）
router.post('/', protect, projectValidation, validate, createProject);
router.put('/:id', protect, projectValidation, validate, updateProject);
router.delete('/:id', protect, deleteProject);

export default router;



