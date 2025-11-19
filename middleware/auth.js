import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * 保护路由的中间件 - 验证 JWT Token
 */
export const protect = async (req, res, next) => {
  let token;

  // 从请求头获取 token
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 获取 token（格式: "Bearer <token>"）
      token = req.headers.authorization.split(' ')[1];

      // 验证 token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 将用户信息附加到请求对象（不包括密码）
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: '用户不存在，请重新登录',
        });
      }

      next();
    } catch (error) {
      console.error('Token 验证失败:', error.message);
      return res.status(401).json({
        success: false,
        message: 'Token 无效或已过期，请重新登录',
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: '未授权访问，请先登录',
    });
  }
};

/**
 * 管理员权限验证中间件
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: '无权访问，需要管理员权限',
    });
  }
};

/**
 * 可选的身份验证中间件（登录用户和游客都可以访问）
 */
export const optional = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch (error) {
      // Token 无效但不阻止请求
      req.user = null;
    }
  }

  next();
};



