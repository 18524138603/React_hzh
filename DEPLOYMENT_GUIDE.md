# 部署指南

本指南详细说明如何将后端 API 部署到各种云平台。

## 📋 部署前准备

### 1. 准备 MongoDB 数据库

选择以下任一方式：

#### MongoDB Atlas（推荐）

1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 创建免费集群（M0 Sandbox）
3. 创建数据库用户
4. 配置网络访问（允许所有 IP：`0.0.0.0/0`）
5. 获取连接字符串：
   ```
   mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

#### 自托管 MongoDB

如果使用自己的服务器：
```bash
# 安装 MongoDB
sudo apt-get install mongodb

# 启动 MongoDB
sudo systemctl start mongodb

# 获取连接字符串
mongodb://localhost:27017/portfolio
```

### 2. 准备环境变量

创建生产环境配置：

```env
NODE_ENV=production
PORT=3000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
JWT_SECRET=your_production_secret_key_change_this
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend-url.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**⚠️ 重要安全提示**：
- 使用强随机字符串作为 `JWT_SECRET`
- 不要在代码中硬编码密钥
- 使用环境变量管理敏感信息

生成安全的 JWT_SECRET：
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🚀 部署到 Render

### 优点
- ✅ 免费套餐
- ✅ 自动 HTTPS
- ✅ 简单易用
- ✅ Git 集成
- ✅ 自动部署

### 步骤

1. **注册 Render 账号**
   - 访问 [render.com](https://render.com)
   - 使用 GitHub 账号登录

2. **创建新的 Web Service**
   - 点击 "New +" → "Web Service"
   - 连接 GitHub 仓库
   - 选择后端项目仓库

3. **配置构建设置**
   - **Name**: `portfolio-backend`
   - **Environment**: `Node`
   - **Region**: 选择离你最近的区域
   - **Branch**: `main`
   - **Root Directory**: `server`（如果后端在子目录）
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. **添加环境变量**
   
   在 "Environment" 选项卡添加：
   ```
   NODE_ENV=production
   MONGO_URI=mongodb+srv://...
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=7d
   CLIENT_URL=https://your-frontend.vercel.app
   ```

5. **部署**
   - 点击 "Create Web Service"
   - 等待构建完成（约 2-5 分钟）
   - 获取 API URL：`https://your-app.onrender.com`

6. **测试**
   ```bash
   curl https://your-app.onrender.com/api
   ```

### 注意事项

- 免费套餐会在 15 分钟无活动后休眠
- 第一次请求可能需要 30 秒唤醒
- 可以使用 cron job 保持活跃

**保持活跃脚本**（使用 GitHub Actions）：

创建 `.github/workflows/keep-alive.yml`：
```yaml
name: Keep Render Service Alive

on:
  schedule:
    - cron: '*/14 * * * *'  # 每 14 分钟运行一次

jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping API
        run: curl https://your-app.onrender.com/api
```

---

## 🚂 部署到 Railway

### 优点
- ✅ 简单快速
- ✅ 免费 $5 额度/月
- ✅ 自动 HTTPS
- ✅ 内置数据库选项

### 步骤

1. **注册 Railway 账号**
   - 访问 [railway.app](https://railway.app)
   - 使用 GitHub 登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 授权并选择仓库

3. **配置项目**
   - Railway 会自动检测 Node.js 项目
   - 自动设置构建和启动命令

4. **添加环境变量**
   - 点击项目 → "Variables"
   - 添加所有环境变量

5. **（可选）添加 MongoDB**
   - 点击 "New" → "Database" → "MongoDB"
   - Railway 会自动创建并连接
   - 使用提供的 `MONGO_URL` 变量

6. **部署**
   - 推送代码自动触发部署
   - 获取域名：`your-app.up.railway.app`

7. **自定义域名（可选）**
   - Settings → Networking → Custom Domain
   - 添加你的域名

---

## ☁️ 部署到 AWS EC2

### 适合场景
- 需要完全控制
- 高流量应用
- 企业级部署

### 步骤

1. **创建 EC2 实例**
   - 登录 AWS Console
   - 启动 EC2 实例（Ubuntu 22.04 LTS）
   - 选择实例类型（t2.micro 免费套餐）
   - 配置安全组（开放端口 80, 443, 22, 3000）

2. **连接到服务器**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **安装 Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```

4. **克隆项目**
   ```bash
   git clone https://github.com/yourusername/your-repo.git
   cd your-repo/server
   npm install
   ```

5. **配置环境变量**
   ```bash
   nano .env
   # 添加所有环境变量
   ```

6. **使用 PM2 启动**
   ```bash
   pm2 start server.js --name portfolio-api
   pm2 startup
   pm2 save
   ```

7. **配置 Nginx 反向代理**
   ```bash
   sudo apt-get install nginx
   sudo nano /etc/nginx/sites-available/portfolio-api
   ```

   添加配置：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   启用站点：
   ```bash
   sudo ln -s /etc/nginx/sites-available/portfolio-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **配置 SSL（Let's Encrypt）**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

9. **设置自动部署**
   
   创建部署脚本 `deploy.sh`：
   ```bash
   #!/bin/bash
   cd /home/ubuntu/your-repo/server
   git pull origin main
   npm install
   pm2 restart portfolio-api
   ```

---

## 🔷 部署到 Azure

### 步骤

1. **安装 Azure CLI**
   ```bash
   curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
   az login
   ```

2. **创建 Web App**
   ```bash
   az webapp up --name portfolio-backend --resource-group myResourceGroup --runtime "NODE:18-lts"
   ```

3. **配置环境变量**
   ```bash
   az webapp config appsettings set --name portfolio-backend --resource-group myResourceGroup --settings MONGO_URI="..." JWT_SECRET="..."
   ```

4. **部署代码**
   ```bash
   git push azure main
   ```

---

## 🟣 部署到 Heroku

**注意**：Heroku 从 2022 年 11 月起不再提供免费套餐。

### 步骤

1. **安装 Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **创建应用**
   ```bash
   heroku create portfolio-backend
   ```

3. **添加环境变量**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGO_URI="..."
   heroku config:set JWT_SECRET="..."
   ```

4. **部署**
   ```bash
   git push heroku main
   ```

5. **查看日志**
   ```bash
   heroku logs --tail
   ```

---

## 📦 使用 Docker 部署

### Dockerfile

创建 `Dockerfile`：
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGO_URI=mongodb://mongo:27017/portfolio
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

### 部署命令

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f api
```

---

## 🔍 部署后检查清单

- [ ] API 可以正常访问
- [ ] MongoDB 连接成功
- [ ] 所有环境变量已配置
- [ ] CORS 配置正确（允许前端域名）
- [ ] JWT 认证正常工作
- [ ] SSL/HTTPS 已启用
- [ ] 速率限制生效
- [ ] 错误日志正常记录
- [ ] 数据库备份已配置

## 🐛 常见问题

### 1. 应用无法启动

**检查**：
```bash
# 查看日志
pm2 logs portfolio-api
# 或 Render/Railway 控制台查看日志
```

**常见原因**：
- 环境变量未设置
- MongoDB 连接失败
- 端口被占用

### 2. CORS 错误

**解决**：
```env
CLIENT_URL=https://your-exact-frontend-url.com
```

确保不包含尾部斜杠。

### 3. MongoDB 连接超时

**检查**：
- MongoDB Atlas IP 白名单
- 连接字符串格式
- 网络防火墙设置

### 4. JWT Token 无效

**原因**：
- 前后端使用不同的 `JWT_SECRET`
- Token 已过期

**解决**：
- 确保 `JWT_SECRET` 一致
- 检查 `JWT_EXPIRE` 设置

## 📊 监控和日志

### PM2 监控

```bash
pm2 monit
pm2 status
pm2 logs
```

### 性能监控工具

- **New Relic**：APM 监控
- **Datadog**：全栈监控
- **Sentry**：错误追踪
- **LogRocket**：用户会话记录

## 🔄 CI/CD 自动部署

### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Render

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Render
        env:
          RENDER_API_KEY: ${{ secrets.RENDER_API_KEY }}
        run: |
          curl -X POST https://api.render.com/deploy/srv-xxx?key=$RENDER_API_KEY
```

## 📝 备份策略

### MongoDB 备份

```bash
# 手动备份
mongodump --uri="mongodb+srv://..." --out=/backup/$(date +%Y%m%d)

# 自动备份（cron job）
0 2 * * * /usr/bin/mongodump --uri="..." --out=/backup/$(date +\%Y\%m\%d)
```

### 代码备份

- 使用 Git 版本控制
- 定期推送到 GitHub/GitLab
- 使用 Git tags 标记发布版本

## 🎯 性能优化

1. **启用 gzip 压缩**（Nginx）
2. **使用 Redis 缓存**
3. **配置 CDN**（Cloudflare）
4. **优化 MongoDB 索引**
5. **使用连接池**
6. **限制请求大小**

## 📞 获取帮助

遇到问题？
- 查看 [README.md](./README.md)
- 阅读 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- 提交 GitHub Issue
- 联系技术支持

---

**祝部署顺利！🚀**



