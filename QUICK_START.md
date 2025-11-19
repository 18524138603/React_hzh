# 🚀 快速开始指南

5 分钟内启动后端 API！

## 📋 前置条件

确保已安装：
- [Node.js](https://nodejs.org/) >= 18.0.0
- [MongoDB](https://www.mongodb.com/try/download/community) 或 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) 账号

## ⚡ 快速启动

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`：

```bash
cp .env.example .env
```

编辑 `.env` 文件（至少配置以下内容）：

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
```

### 3. 启动 MongoDB

**本地 MongoDB**：
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongodb
```

**或使用 MongoDB Atlas**：
在 `.env` 中使用你的 Atlas 连接字符串。

### 4. 导入测试数据

```bash
npm run seed
```

这会创建：
- ✅ 管理员账号：`admin@example.com` / `admin123`
- ✅ 普通用户：`user@example.com` / `user123`
- ✅ 3 个示例项目
- ✅ 2 篇博客文章
- ✅ 2 条评论

### 5. 启动服务器

```bash
# 开发模式（热重载）
npm run dev

# 或生产模式
npm start
```

服务器将在 http://localhost:3000 运行！

## 🧪 测试 API

### 1. 浏览器测试

访问：http://localhost:3000

你会看到 API 欢迎页面和所有端点列表。

### 2. 使用 cURL

```bash
# 登录获取 token
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# 获取所有项目
curl http://localhost:3000/api/projects

# 创建项目（需要 token）
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "新项目",
    "description": "项目描述",
    "technologies": ["React", "Node.js"]
  }'
```

### 3. 使用 Postman

1. 导入 `postman_collection.json`
2. 修改环境变量 `baseUrl` 为 `http://localhost:3000/api`
3. 运行 "Login" 请求（会自动保存 token）
4. 测试其他端点

## 📡 API 端点速览

| 端点 | 方法 | 描述 | 认证 |
|------|------|------|------|
| `/api/users/register` | POST | 注册 | ❌ |
| `/api/users/login` | POST | 登录 | ❌ |
| `/api/users/me` | GET | 获取当前用户 | ✅ |
| `/api/projects` | GET | 获取所有项目 | ❌ |
| `/api/projects` | POST | 创建项目 | ✅ |
| `/api/projects/:id` | PUT | 更新项目 | ✅ |
| `/api/projects/:id` | DELETE | 删除项目 | ✅ |
| `/api/blog` | GET | 获取所有文章 | ❌ |
| `/api/blog` | POST | 创建文章 | ✅ |
| `/api/blog/:id/comments` | POST | 添加评论 | ❌ |
| `/api/contact` | POST | 提交联系表单 | ❌ |

完整的 API 文档见 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🔑 测试账号

**管理员**：
- 邮箱：`admin@example.com`
- 密码：`admin123`
- 权限：所有功能 + 管理后台

**普通用户**：
- 邮箱：`user@example.com`
- 密码：`user123`
- 权限：基本功能（CRUD 项目和博客）

## 🔄 常用命令

```bash
# 开发模式（热重载）
npm run dev

# 生产模式
npm start

# 导入种子数据
npm run seed

# 删除所有数据
npm run seed -- -d
```

## 🐛 常见问题

### MongoDB 连接失败

**错误**：`MongooseServerSelectionError: connect ECONNREFUSED`

**解决**：
1. 确保 MongoDB 正在运行
2. 检查 `MONGO_URI` 配置
3. 如果使用 Atlas，检查网络白名单

### 端口已被占用

**错误**：`Error: listen EADDRINUSE: address already in use :::3000`

**解决**：
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

或修改 `.env` 中的 `PORT`：
```env
PORT=3001
```

### JWT Token 错误

**错误**：`Token 无效或已过期`

**解决**：
1. 确保设置了 `JWT_SECRET`
2. 重新登录获取新 token
3. 检查请求头格式：`Authorization: Bearer <token>`

## 📚 下一步

- 📖 阅读 [README.md](./README.md) 了解详细信息
- 📡 查看 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) 学习所有 API
- 🚀 查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 学习部署
- 🔧 连接前端项目（React）

## 🎉 成功！

你的后端 API 已经运行起来了！现在可以：
1. 连接前端项目
2. 开发新功能
3. 部署到生产环境

需要帮助？查看文档或提交 Issue。

**Happy Coding! 🚀**



