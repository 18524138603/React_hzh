import { body, validationResult } from 'express-validator';

/**
 * 验证结果处理中间件
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: '验证失败',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

/**
 * 注册验证规则
 */
export const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('用户名长度应在 3-30 个字符之间')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('用户名只能包含字母、数字和下划线'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('请提供有效的邮箱地址')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('密码至少需要 6 个字符'),
];

/**
 * 登录验证规则
 */
export const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('请提供有效的邮箱地址')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('请提供密码'),
];

/**
 * 项目验证规则
 */
export const projectValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('请提供项目标题')
    .isLength({ max: 100 })
    .withMessage('标题不能超过 100 个字符'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('请提供项目描述')
    .isLength({ max: 1000 })
    .withMessage('描述不能超过 1000 个字符'),
  body('technologies')
    .optional()
    .isArray()
    .withMessage('技术标签必须是数组'),
];

/**
 * 博客文章验证规则
 */
export const blogValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('请提供文章标题')
    .isLength({ max: 200 })
    .withMessage('标题不能超过 200 个字符'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('请提供文章内容'),
  body('author')
    .trim()
    .notEmpty()
    .withMessage('请提供作者名称'),
];

/**
 * 评论验证规则
 */
export const commentValidation = [
  body('author')
    .trim()
    .notEmpty()
    .withMessage('请提供作者名称')
    .isLength({ max: 50 })
    .withMessage('作者名称不能超过 50 个字符'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('请提供评论内容')
    .isLength({ max: 1000 })
    .withMessage('评论内容不能超过 1000 个字符'),
];

/**
 * 更新评论验证规则（只需要验证 content）
 */
export const commentUpdateValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('请提供评论内容')
    .isLength({ max: 1000 })
    .withMessage('评论内容不能超过 1000 个字符'),
];

/**
 * 联系表单验证规则
 */
export const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('请提供姓名')
    .isLength({ max: 100 })
    .withMessage('姓名不能超过 100 个字符'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('请提供有效的邮箱地址')
    .normalizeEmail(),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('请提供留言内容')
    .isLength({ max: 2000 })
    .withMessage('留言内容不能超过 2000 个字符'),
];



