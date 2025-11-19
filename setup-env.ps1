# PowerShell 脚本：创建 .env 文件

Write-Host "🔧 正在创建 .env 配置文件..." -ForegroundColor Cyan
Write-Host ""

$envContent = @"
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Atlas Connection
MONGO_URI=mongodb+srv://daiwvcc_db_user:T7HMQqY5DtyqDTzf@cluster0.806ueaq.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Cluster0

# JWT Secret (生产环境请修改为更强的密钥)
JWT_SECRET=portfolio_jwt_secret_key_2024_change_in_production_abc123xyz789
JWT_EXPIRE=7d

# CORS Configuration (前端 URL)
CLIENT_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
"@

# 创建 .env 文件
$envContent | Out-File -FilePath ".env" -Encoding UTF8 -NoNewline

Write-Host "✅ .env 文件创建成功！" -ForegroundColor Green
Write-Host ""
Write-Host "📄 文件位置: $PWD\.env" -ForegroundColor Yellow
Write-Host ""
Write-Host "🔍 配置内容:" -ForegroundColor Cyan
Write-Host "   - PORT: 3000"
Write-Host "   - MongoDB: MongoDB Atlas (Cluster0)"
Write-Host "   - 数据库: portfolio"
Write-Host "   - JWT 过期时间: 7 天"
Write-Host ""
Write-Host "📝 下一步:" -ForegroundColor Green
Write-Host "   1. 测试数据库连接: npm run test-db"
Write-Host "   2. 导入种子数据: npm run seed"
Write-Host "   3. 启动服务器: npm run dev"
Write-Host ""



