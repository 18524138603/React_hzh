import express from 'express';
import {
  getAllBlogPosts,
  getBlogPostById,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../controllers/blogController.js';
import {
  getCommentsByBlogId,
  createComment,
  updateComment,
  deleteComment,
} from '../controllers/commentController.js';
import { protect, optional } from '../middleware/auth.js';
import { blogValidation, commentValidation, commentUpdateValidation, validate } from '../middleware/validate.js';

const router = express.Router();

// 博客文章路由
router.get('/', getAllBlogPosts);
router.get('/:id', getBlogPostById);
router.post('/', protect, blogValidation, validate, createBlogPost);
router.put('/:id', protect, blogValidation, validate, updateBlogPost);
router.delete('/:id', protect, deleteBlogPost);

// 评论路由
router.get('/:postId/comments', getCommentsByBlogId);
router.post('/:postId/comments', optional, commentValidation, validate, createComment);
router.put('/:postId/comments/:commentId', protect, commentUpdateValidation, validate, updateComment);
router.delete('/:postId/comments/:commentId', protect, deleteComment);

export default router;



