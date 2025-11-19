import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

/**
 * @desc    用户注册
 * @route   POST /api/users/register
 * @access  Public
 */
export const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // 检查用户是否已存在
    const userExists = await User.findOne({ $or: [{ email }, { username }] });

    if (userExists) {
      res.status(400);
      throw new Error(
        userExists.email === email ? '该邮箱已被注册' : '该用户名已被使用'
      );
    }

    // 创建用户
    const user = await User.create({
      username,
      email,
      password,
      role: 'user', // 默认角色
    });

    if (user) {
      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        message: '注册成功',
        data: {
          user: {
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            role: user.role,
          },
          token,
        },
      });
    } else {
      res.status(400);
      throw new Error('用户创建失败');
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    用户登录
 * @route   POST /api/users/login
 * @access  Public
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 查找用户（包括密码字段）
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      res.status(401);
      throw new Error('邮箱或密码错误');
    }

    // 验证密码
    const isPasswordMatch = await user.matchPassword(password);

    if (!isPasswordMatch) {
      res.status(401);
      throw new Error('邮箱或密码错误');
    }

    // 生成 token
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: '登录成功',
      data: {
        user: {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
          role: user.role,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取当前用户信息
 * @route   GET /api/users/me
 * @access  Private
 */
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      data: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新用户信息
 * @route   PUT /api/users/me
 * @access  Private
 */
export const updateMe = async (req, res, next) => {
  try {
    const { username, email } = req.body;

    const user = await User.findById(req.user._id);

    if (user) {
      user.username = username || user.username;
      user.email = email || user.email;

      const updatedUser = await user.save();

      res.json({
        success: true,
        message: '用户信息更新成功',
        data: {
          id: updatedUser._id.toString(),
          username: updatedUser.username,
          email: updatedUser.email,
          role: updatedUser.role,
        },
      });
    } else {
      res.status(404);
      throw new Error('用户未找到');
    }
  } catch (error) {
    next(error);
  }
};



