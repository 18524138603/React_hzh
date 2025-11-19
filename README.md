# Portfolio Backend API

完整的后端 API 系统，使用 Node.js + Express + MongoDB + JWT 构建。

## 🚀 功能特性

- ✅ **用户认证系统**：JWT 登录注册、密码加密（bcrypt）
- ✅ **项目管理**：完整的 CRUD 操作
- ✅ **博客系统**：文章管理、评论功能
- ✅ **联系表单**：留言提交和管理
- ✅ **权限控制**：基于角色的访问控制（RBAC）
- ✅ **数据验证**：express-validator 字段验证
- ✅ **安全防护**：helmet、CORS、速率限制
- ✅ **错误处理**：统一错误处理中间件
- ✅ **MongoDB 索引**：查询性能优化

## 📋 技术栈

- **运行时**：Node.js 18+
- **框架**：Express 4.18
- **数据库**：MongoDB + Mongoose 8.0
- **认证**：JWT + bcryptjs
- **验证**：express-validator
- **安全**：helmet、cors、express-rate-limit
- **环境变量**：dotenv

## 🛠️ 本地开发

### 前置要求

- Node.js >= 18.0.0
- MongoDB（本地安装或使用 MongoDB Atlas）
- npm 或 yarn 或 pnpm

### 安装步骤

1. **克隆项目**

```bash
git clone <repository-url>
cd server
```

2. **安装依赖**

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

3. **配置环境变量**

复制 `.env.example` 为 `.env` 并填写配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/portfolio

# JWT Secret
JWT_SECRET=your_super_secure_jwt_secret_key
JWT_EXPIRE=7d

# Frontend URL
CLIENT_URL=http://localhost:5173
```

4. **启动 MongoDB**

如果使用本地 MongoDB：

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongodb
# 或
mongod
```

如果使用 MongoDB Atlas，直接在 `.env` 中配置连接字符串。

5. **导入种子数据（可选）**

```bash
npm run seed
```

这会创建测试数据：
- 管理员账号：`admin@example.com` / `admin123`
- 普通用户：`user@example.com` / `user123`
- 3 个示例项目
- 2 篇博客文章
- 2 条评论

6. **启动开发服务器**

```bash
npm run dev
```

服务器将在 http://localhost:3000 运行。

7. **测试 API**

访问 http://localhost:3000 查看 API 信息。

访问 http://localhost:3000/api 查看所有端点列表。

## 📡 API 端点

### 认证 API (`/api/users`)

| 方法 | 端点 | 描述 | 认证 |
|------|------|------|------|
| POST | `/register` | 用户注册 | ❌ |
| POST | `/login` | 用户登录 | ❌ |
| GET | `/me` | 获取当前用户信息 | ✅ |
| PUT | `/me` | 更新当前用户信息 | ✅ |

### 项目 API (`/api/projects`)

| 方法 | 端点 | 描述 | 认证 |
|------|------|------|------|
| GET | `/` | 获取所有项目 | ❌ |
| GET | `/:id` | 获取单个项目 | ❌ |
| POST | `/` | 创建项目 | ✅ |
| PUT | `/:id` | 更新项目 | ✅ |
| DELETE | `/:id` | 删除项目 | ✅ |

### 博客 API (`/api/blog`)

| 方法 | 端点 | 描述 | 认证 |
|------|------|------|------|
| GET | `/` | 获取所有文章 | ❌ |
| GET | `/:id` | 获取单个文章 | ❌ |
| POST | `/` | 创建文章 | ✅ |
| PUT | `/:id` | 更新文章 | ✅ |
| DELETE | `/:id` | 删除文章 | ✅ |
| GET | `/:postId/comments` | 获取文章评论 | ❌ |
| POST | `/:postId/comments` | 创建评论 | ❌ |
| PUT | `/:postId/comments/:commentId` | 更新评论 | ✅ |
| DELETE | `/:postId/comments/:commentId` | 删除评论 | ✅ |

### 联系 API (`/api/contact`)

| 方法 | 端点 | 描述 | 认证 |
|------|------|------|------|
| POST | `/` | 提交联系表单 | ❌ |
| GET | `/` | 获取所有留言 | 👑 Admin |
| GET | `/:id` | 获取单个留言 | 👑 Admin |
| DELETE | `/:id` | 删除留言 | 👑 Admin |

详细的 API 文档请查看 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🔐 认证方式

API 使用 JWT Bearer Token 认证：

```http
Authorization: Bearer <your-jwt-token>
```

### 登录流程

1. 注册或登录获取 token
2. 在请求头中添加 `Authorization: Bearer <token>`
3. 后端验证 token 并返回用户信息

### 示例请求

```javascript
// 登录
const response = await fetch('http://localhost:3000/api/users/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'admin123',
  }),
});

const { data } = await response.json();
const token = data.token;

// 使用 token 访问受保护路由
const projects = await fetch('http://localhost:3000/api/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
  body: JSON.stringify({
    title: 'New Project',
    description: 'Project description',
    technologies: ['React', 'Node.js'],
  }),
});
```

## 🚢 部署

### Render 部署

1. 在 [Render](https://render.com) 创建新的 Web Service
2. 连接 GitHub 仓库
3. 配置构建命令：`npm install`
4. 配置启动命令：`npm start`
5. 添加环境变量（在 Render 控制台）：
   - `MONGO_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `CLIENT_URL`（你的前端 URL）

### Railway 部署

1. 在 [Railway](https://railway.app) 创建新项目
2. 从 GitHub 导入仓库
3. Railway 会自动检测 Node.js 项目
4. 添加环境变量
5. 部署完成

### Vercel 部署

虽然 Vercel 主要用于前端，但也可以部署 Express API：

1. 安装 Vercel CLI：`npm i -g vercel`
2. 在项目根目录创建 `vercel.json`：

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

3. 运行 `vercel` 并按提示操作

### 环境变量配置

确保在生产环境配置以下环境变量：

```env
NODE_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
JWT_SECRET=your_production_secret_key
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend-url.com
PORT=3000
```

## 📝 脚本命令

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

## 🔧 故障排除

### MongoDB 连接失败

1. 检查 MongoDB 是否正在运行
2. 验证 `MONGO_URI` 环境变量
3. 如果使用 MongoDB Atlas，检查 IP 白名单

### JWT 认证错误

1. 确保 `JWT_SECRET` 已设置
2. 检查 token 是否过期
3. 验证 `Authorization` 头格式

### CORS 错误

1. 检查 `CLIENT_URL` 环境变量
2. 确保前端 URL 在 CORS 白名单中

## 📚 相关文档

- [API 详细文档](./API_DOCUMENTATION.md)
- [部署指南](./DEPLOYMENT_GUIDE.md)
- [Postman 测试集合](./postman_collection.json)

## 👨‍💻 开发者

- GitHub: [@yourusername]
- Email: your.email@example.com

## 📄 许可证

MIT License



