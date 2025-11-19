import BlogPost from '../models/BlogPost.js';
import Comment from '../models/Comment.js';

/**
 * @desc    获取所有博客文章
 * @route   GET /api/blog
 * @access  Public
 */
export const getAllBlogPosts = async (req, res, next) => {
  try {
    const blogPosts = await BlogPost.find()
      .populate('comments')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: blogPosts.length,
      data: blogPosts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取单个博客文章
 * @route   GET /api/blog/:id
 * @access  Public
 */
export const getBlogPostById = async (req, res, next) => {
  try {
    const blogPost = await BlogPost.findById(req.params.id).populate('comments');

    if (!blogPost) {
      res.status(404);
      throw new Error('博客文章未找到');
    }

    res.json({
      success: true,
      data: blogPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    创建博客文章
 * @route   POST /api/blog
 * @access  Private (需要登录)
 */
export const createBlogPost = async (req, res, next) => {
  try {
    const { title, content, excerpt, author, imageUrl } = req.body;

    const blogPost = await BlogPost.create({
      title,
      content,
      excerpt: excerpt || '',
      author,
      imageUrl: imageUrl || '',
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: '博客文章创建成功',
      data: blogPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新博客文章
 * @route   PUT /api/blog/:id
 * @access  Private (需要登录)
 */
export const updateBlogPost = async (req, res, next) => {
  try {
    const { title, content, excerpt, author, imageUrl } = req.body;

    let blogPost = await BlogPost.findById(req.params.id);

    if (!blogPost) {
      res.status(404);
      throw new Error('博客文章未找到');
    }

    // 更新字段
    blogPost.title = title !== undefined ? title : blogPost.title;
    blogPost.content = content !== undefined ? content : blogPost.content;
    blogPost.excerpt = excerpt !== undefined ? excerpt : blogPost.excerpt;
    blogPost.author = author !== undefined ? author : blogPost.author;
    blogPost.imageUrl = imageUrl !== undefined ? imageUrl : blogPost.imageUrl;

    const updatedBlogPost = await blogPost.save();

    res.json({
      success: true,
      message: '博客文章更新成功',
      data: updatedBlogPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除博客文章
 * @route   DELETE /api/blog/:id
 * @access  Private (需要登录)
 */
export const deleteBlogPost = async (req, res, next) => {
  try {
    const blogPost = await BlogPost.findById(req.params.id);

    if (!blogPost) {
      res.status(404);
      throw new Error('博客文章未找到');
    }

    // 删除文章前先删除所有评论
    await Comment.deleteMany({ blogId: blogPost._id });

    await blogPost.deleteOne();

    res.json({
      success: true,
      message: '博客文章删除成功',
    });
  } catch (error) {
    next(error);
  }
};



