import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// 导入路由
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

// 加载环境变量
dotenv.config();

// 连接数据库
connectDB();

// 初始化 Express 应用
const app = express();

// ============ 中间件 ============

// CORS 配置 - 必须在其他中间件之前
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:5173',
      process.env.CLIENT_URL
    ].filter(Boolean);
    
    // 允许没有 origin 的请求（如 Postman）
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      callback(null, true); // 开发环境暂时允许所有来源
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Authorization'],
  maxAge: 86400 // 24小时
};
app.use(cors(corsOptions));

// 处理 OPTIONS 预检请求
app.options('*', cors(corsOptions));

// 安全头部（在 CORS 之后）
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Body 解析器
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 速率限制
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 分钟
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // 限制 100 次请求
  message: {
    success: false,
    message: '请求过于频繁，请稍后再试',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// 应用速率限制到所有 API 路由
app.use('/api/', limiter);

// ============ 路由 ============

// 健康检查
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio Backend API 运行正常',
    version: '1.0.0',
    endpoints: {
      auth: '/api/users',
      projects: '/api/projects',
      blog: '/api/blog',
      contact: '/api/contact',
    },
  });
});

app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'API 端点',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/users/register',
        login: 'POST /api/users/login',
        me: 'GET /api/users/me (需要认证)',
      },
      projects: {
        getAll: 'GET /api/projects',
        getById: 'GET /api/projects/:id',
        create: 'POST /api/projects (需要认证)',
        update: 'PUT /api/projects/:id (需要认证)',
        delete: 'DELETE /api/projects/:id (需要认证)',
      },
      blog: {
        getAll: 'GET /api/blog',
        getById: 'GET /api/blog/:id',
        create: 'POST /api/blog (需要认证)',
        update: 'PUT /api/blog/:id (需要认证)',
        delete: 'DELETE /api/blog/:id (需要认证)',
        comments: {
          getAll: 'GET /api/blog/:postId/comments',
          create: 'POST /api/blog/:postId/comments',
          update: 'PUT /api/blog/:postId/comments/:commentId (需要认证)',
          delete: 'DELETE /api/blog/:postId/comments/:commentId (需要认证)',
        },
      },
      contact: {
        submit: 'POST /api/contact',
        getAll: 'GET /api/contact (需要管理员)',
        getById: 'GET /api/contact/:id (需要管理员)',
        delete: 'DELETE /api/contact/:id (需要管理员)',
      },
    },
  });
});

// API 路由
app.use('/api/users', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/contact', contactRoutes);

// ============ 错误处理 ============
app.use(notFound);
app.use(errorHandler);

// ============ 启动服务器 ============
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   🚀 Portfolio Backend API                 ║
║   📡 Server running on port ${PORT}           ║
║   🌍 Environment: ${process.env.NODE_ENV || 'development'}              ║
║   🔗 URL: http://localhost:${PORT}            ║
╚════════════════════════════════════════════╝
  `);
});

// 优雅关闭
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('💤 HTTP server closed');
  });
});


