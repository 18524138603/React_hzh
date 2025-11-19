# API 详细文档

本文档详细说明了所有 API 端点的请求和响应格式。

## 基础信息

- **Base URL**: `http://localhost:3000/api`
- **生产环境**: `https://your-domain.com/api`
- **认证方式**: JWT Bearer Token
- **Content-Type**: `application/json`

## 响应格式

所有 API 响应遵循统一格式：

### 成功响应

```json
{
  "success": true,
  "message": "操作成功",
  "data": { ... },
  "count": 10  // 列表接口会包含
}
```

### 错误响应

```json
{
  "success": false,
  "message": "错误信息",
  "errors": [  // 验证错误时包含
    {
      "field": "email",
      "message": "请提供有效的邮箱地址"
    }
  ]
}
```

## 认证 API

### 1. 用户注册

**POST** `/users/register`

**请求体**：
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**成功响应** (201 Created)：
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "testuser",
      "email": "test@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**错误响应** (400 Bad Request)：
```json
{
  "success": false,
  "message": "该邮箱已被注册"
}
```

### 2. 用户登录

**POST** `/users/login`

**请求体**：
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "testuser",
      "email": "test@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**错误响应** (401 Unauthorized)：
```json
{
  "success": false,
  "message": "邮箱或密码错误"
}
```

### 3. 获取当前用户信息

**GET** `/users/me`

**认证**：必需

**请求头**：
```http
Authorization: Bearer <token>
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com",
    "role": "user"
  }
}
```

### 4. 更新当前用户信息

**PUT** `/users/me`

**认证**：必需

**请求体**：
```json
{
  "username": "newusername",
  "email": "newemail@example.com"
}
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "用户信息更新成功",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "username": "newusername",
    "email": "newemail@example.com",
    "role": "user"
  }
}
```

---

## 项目 API

### 1. 获取所有项目

**GET** `/projects`

**成功响应** (200 OK)：
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "电商平台",
      "description": "一个功能完善的电商平台",
      "imageUrl": "https://example.com/image.jpg",
      "githubUrl": "https://github.com/username/project",
      "liveUrl": "https://project-demo.com",
      "technologies": ["React", "Node.js", "MongoDB"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. 获取单个项目

**GET** `/projects/:id`

**成功响应** (200 OK)：
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "电商平台",
    "description": "一个功能完善的电商平台",
    "imageUrl": "https://example.com/image.jpg",
    "githubUrl": "https://github.com/username/project",
    "liveUrl": "https://project-demo.com",
    "technologies": ["React", "Node.js", "MongoDB"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**错误响应** (404 Not Found)：
```json
{
  "success": false,
  "message": "项目未找到"
}
```

### 3. 创建项目

**POST** `/projects`

**认证**：必需

**请求体**：
```json
{
  "title": "新项目",
  "description": "项目描述",
  "imageUrl": "https://example.com/image.jpg",
  "githubUrl": "https://github.com/username/project",
  "liveUrl": "https://project-demo.com",
  "technologies": ["React", "TypeScript"]
}
```

**成功响应** (201 Created)：
```json
{
  "success": true,
  "message": "项目创建成功",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "新项目",
    "description": "项目描述",
    "imageUrl": "https://example.com/image.jpg",
    "githubUrl": "https://github.com/username/project",
    "liveUrl": "https://project-demo.com",
    "technologies": ["React", "TypeScript"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. 更新项目

**PUT** `/projects/:id`

**认证**：必需

**请求体**（所有字段可选）：
```json
{
  "title": "更新后的标题",
  "description": "更新后的描述",
  "technologies": ["Vue.js", "Node.js"]
}
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "项目更新成功",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "更新后的标题",
    "description": "更新后的描述",
    "technologies": ["Vue.js", "Node.js"],
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

### 5. 删除项目

**DELETE** `/projects/:id`

**认证**：必需

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "项目删除成功"
}
```

---

## 博客 API

### 1. 获取所有博客文章

**GET** `/blog`

**成功响应** (200 OK)：
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "React Hooks 完全指南",
      "content": "# React Hooks 完全指南\n\n内容...",
      "excerpt": "React Hooks 是 React 16.8 引入的新特性...",
      "author": "Admin",
      "imageUrl": "https://example.com/image.jpg",
      "comments": [
        {
          "id": "507f191e810c19729de860ea",
          "author": "John Doe",
          "content": "非常实用的文章！",
          "createdAt": "2024-01-01T00:00:00.000Z"
        }
      ],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. 获取单个博客文章

**GET** `/blog/:id`

**成功响应** (200 OK)：
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "React Hooks 完全指南",
    "content": "# React Hooks 完全指南\n\n详细内容...",
    "excerpt": "React Hooks 是 React 16.8 引入的新特性...",
    "author": "Admin",
    "imageUrl": "https://example.com/image.jpg",
    "comments": [...],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 3. 创建博客文章

**POST** `/blog`

**认证**：必需

**请求体**：
```json
{
  "title": "新博客文章",
  "content": "# 标题\n\n内容...",
  "excerpt": "文章摘要（可选，不提供会自动生成）",
  "author": "Author Name",
  "imageUrl": "https://example.com/image.jpg"
}
```

**成功响应** (201 Created)：
```json
{
  "success": true,
  "message": "博客文章创建成功",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "新博客文章",
    "content": "# 标题\n\n内容...",
    "excerpt": "文章摘要",
    "author": "Author Name",
    "imageUrl": "https://example.com/image.jpg",
    "comments": [],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. 更新博客文章

**PUT** `/blog/:id`

**认证**：必需

**请求体**（所有字段可选）：
```json
{
  "title": "更新后的标题",
  "content": "更新后的内容"
}
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "博客文章更新成功",
  "data": { ... }
}
```

### 5. 删除博客文章

**DELETE** `/blog/:id`

**认证**：必需

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "博客文章删除成功"
}
```

---

## 评论 API

### 1. 获取文章的所有评论

**GET** `/blog/:postId/comments`

**成功响应** (200 OK)：
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "507f191e810c19729de860ea",
      "blogId": "507f1f77bcf86cd799439011",
      "author": "John Doe",
      "content": "非常实用的文章！",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. 创建评论

**POST** `/blog/:postId/comments`

**认证**：可选（游客也可以评论）

**请求体**：
```json
{
  "author": "John Doe",
  "content": "这是一条评论"
}
```

**成功响应** (201 Created)：
```json
{
  "success": true,
  "message": "评论创建成功",
  "data": {
    "id": "507f191e810c19729de860ea",
    "blogId": "507f1f77bcf86cd799439011",
    "author": "John Doe",
    "content": "这是一条评论",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 3. 更新评论

**PUT** `/blog/:postId/comments/:commentId`

**认证**：必需（只能修改自己的评论）

**请求体**：
```json
{
  "content": "更新后的评论内容"
}
```

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "评论更新成功",
  "data": { ... }
}
```

### 4. 删除评论

**DELETE** `/blog/:postId/comments/:commentId`

**认证**：必需（只能删除自己的评论或管理员）

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "评论删除成功"
}
```

---

## 联系表单 API

### 1. 提交联系表单

**POST** `/contact`

**请求体**：
```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "message": "我想了解更多关于您的服务..."
}
```

**成功响应** (201 Created)：
```json
{
  "success": true,
  "message": "您的留言已提交成功，我们会尽快回复您！",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "张三",
    "email": "zhangsan@example.com",
    "message": "我想了解更多关于您的服务...",
    "status": "pending",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 2. 获取所有联系表单（管理员）

**GET** `/contact`

**认证**：必需（管理员）

**成功响应** (200 OK)：
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### 3. 获取单个联系表单（管理员）

**GET** `/contact/:id`

**认证**：必需（管理员）

**成功响应** (200 OK)：
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "张三",
    "email": "zhangsan@example.com",
    "message": "我想了解更多关于您的服务...",
    "status": "read",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. 删除联系表单（管理员）

**DELETE** `/contact/:id`

**认证**：必需（管理员）

**成功响应** (200 OK)：
```json
{
  "success": true,
  "message": "联系表单删除成功"
}
```

---

## HTTP 状态码

| 状态码 | 描述 |
|--------|------|
| 200 | 请求成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未授权（未登录或 token 无效） |
| 403 | 禁止访问（无权限） |
| 404 | 资源未找到 |
| 500 | 服务器内部错误 |

## 错误代码

常见错误信息：

- `"未授权访问，请先登录"` - 需要提供有效的 token
- `"Token 无效或已过期，请重新登录"` - token 过期或格式错误
- `"无权访问，需要管理员权限"` - 普通用户访问管理员接口
- `"资源未找到，ID 格式无效"` - MongoDB ObjectId 格式错误
- `"验证失败"` - 请求参数不符合要求

## 测试工具

推荐使用以下工具测试 API：

1. **Postman**：导入 `postman_collection.json`
2. **cURL**：命令行测试
3. **REST Client**：VS Code 插件
4. **Insomnia**：API 调试工具

## 示例代码

### JavaScript/Fetch

```javascript
// 登录获取 token
const login = async () => {
  const response = await fetch('http://localhost:3000/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@example.com',
      password: 'admin123'
    })
  });
  const data = await response.json();
  return data.data.token;
};

// 创建项目
const createProject = async (token) => {
  const response = await fetch('http://localhost:3000/api/projects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      title: '新项目',
      description: '项目描述',
      technologies: ['React', 'Node.js']
    })
  });
  return await response.json();
};
```

### Axios

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: { 'Content-Type': 'application/json' }
});

// 请求拦截器：添加 token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 登录
const login = async (email, password) => {
  const { data } = await api.post('/users/login', { email, password });
  localStorage.setItem('token', data.data.token);
  return data;
};

// 获取所有项目
const getProjects = async () => {
  const { data } = await api.get('/projects');
  return data.data;
};
```



