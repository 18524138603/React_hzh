import Comment from '../models/Comment.js';
import BlogPost from '../models/BlogPost.js';

/**
 * @desc    获取博客文章的所有评论
 * @route   GET /api/blog/:postId/comments
 * @access  Public
 */
export const getCommentsByBlogId = async (req, res, next) => {
  try {
    const comments = await Comment.find({ blogId: req.params.postId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    创建评论
 * @route   POST /api/blog/:postId/comments
 * @access  Public
 */
export const createComment = async (req, res, next) => {
  try {
    const { author, content } = req.body;
    const { postId } = req.params;

    // 验证博客文章是否存在
    const blogPost = await BlogPost.findById(postId);

    if (!blogPost) {
      res.status(404);
      throw new Error('博客文章未找到');
    }

    const comment = await Comment.create({
      blogId: postId,
      author,
      content,
      userId: req.user ? req.user._id : null,
    });

    res.status(201).json({
      success: true,
      message: '评论创建成功',
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新评论
 * @route   PUT /api/blog/:postId/comments/:commentId
 * @access  Private (需要登录)
 */
export const updateComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const { commentId } = req.params;

    let comment = await Comment.findById(commentId);

    if (!comment) {
      res.status(404);
      throw new Error('评论未找到');
    }

    // 验证用户权限（只能修改自己的评论）
    if (req.user && comment.userId && comment.userId.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('无权修改此评论');
    }

    comment.content = content;
    const updatedComment = await comment.save();

    res.json({
      success: true,
      message: '评论更新成功',
      data: updatedComment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除评论
 * @route   DELETE /api/blog/:postId/comments/:commentId
 * @access  Private (需要登录)
 */
export const deleteComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      res.status(404);
      throw new Error('评论未找到');
    }

    // 验证用户权限（只能删除自己的评论或管理员）
    if (
      req.user &&
      comment.userId &&
      comment.userId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('无权删除此评论');
    }

    await comment.deleteOne();

    res.json({
      success: true,
      message: '评论删除成功',
    });
  } catch (error) {
    next(error);
  }
};



