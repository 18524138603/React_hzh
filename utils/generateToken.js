import jwt from 'jsonwebtoken';

/**
 * 生成 JWT Token
 * @param {string} id - 用户 ID
 * @returns {string} JWT Token
 */
export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

/**
 * 验证 JWT Token
 * @param {string} token - JWT Token
 * @returns {object} 解码后的 payload
 */
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Token 无效或已过期');
  }
};



