import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Project from '../models/Project.js';
import BlogPost from '../models/BlogPost.js';
import Comment from '../models/Comment.js';
import Contact from '../models/Contact.js';

// 加载环境变量
dotenv.config();

// 连接数据库
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// 示例数据
const users = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    username: 'testuser',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
  },
];

const projects = [
  {
    title: '电商平台',
    description: '一个功能完善的电商平台，支持商品浏览、购物车、订单管理等功能。使用 React、Node.js、MongoDB 构建。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/username/ecommerce',
    liveUrl: 'https://ecommerce-demo.com',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux', 'Tailwind CSS'],
  },
  {
    title: '任务管理系统',
    description: '团队协作任务管理工具，支持看板视图、任务分配、进度跟踪等功能。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/username/task-manager',
    liveUrl: 'https://task-manager-demo.com',
    technologies: ['Vue.js', 'Vuex', 'TypeScript', 'Firebase'],
  },
  {
    title: '天气预报应用',
    description: '实时天气预报应用，支持多城市查询、天气预警、空气质量指数等功能。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/username/weather-app',
    liveUrl: 'https://weather-app-demo.com',
    technologies: ['React Native', 'Redux Toolkit', 'Weather API'],
  },
];

const blogPosts = [
  {
    title: 'React Hooks 完全指南',
    content: `# React Hooks 完全指南

## 什么是 Hooks？

React Hooks 是 React 16.8 引入的新特性，它让你在不编写 class 的情况下使用 state 和其他 React 特性。

## 常用 Hooks

### useState

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

### useEffect

\`\`\`javascript
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

## 自定义 Hooks

自定义 Hook 是一个函数，其名称以 "use" 开头，函数内部可以调用其他的 Hook。

\`\`\`javascript
function useWindowSize() {
  const [size, setSize] = useState([window.innerWidth, window.innerHeight]);
  
  useEffect(() => {
    const handleResize = () => {
      setSize([window.innerWidth, window.innerHeight]);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return size;
}
\`\`\`

## 最佳实践

1. 只在最顶层使用 Hook
2. 只在 React 函数中调用 Hook
3. 使用 ESLint 插件检查 Hook 规则`,
    excerpt: 'React Hooks 是 React 16.8 引入的新特性，本文详细介绍了常用 Hooks 的使用方法和最佳实践。',
    author: 'Admin',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
  },
  {
    title: 'MongoDB 性能优化技巧',
    content: `# MongoDB 性能优化技巧

## 索引优化

索引是提高 MongoDB 查询性能的关键。

### 创建索引

\`\`\`javascript
db.collection.createIndex({ field: 1 });
\`\`\`

### 复合索引

\`\`\`javascript
db.collection.createIndex({ field1: 1, field2: -1 });
\`\`\`

## 查询优化

1. 使用 \`.explain()\` 分析查询性能
2. 避免全表扫描
3. 使用投影减少返回字段

## 连接池配置

合理配置连接池大小可以提高并发性能。

\`\`\`javascript
mongoose.connect(uri, {
  maxPoolSize: 50,
  minPoolSize: 10
});
\`\`\``,
    excerpt: '本文介绍了 MongoDB 性能优化的关键技巧，包括索引优化、查询优化和连接池配置。',
    author: 'Admin',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
  },
];

const comments = [
  {
    author: 'John Doe',
    content: '非常实用的文章，学到了很多！',
  },
  {
    author: 'Jane Smith',
    content: '写得很详细，感谢分享！',
  },
];

// 导入数据
const importData = async () => {
  try {
    await connectDB();

    // 清空现有数据
    await User.deleteMany();
    await Project.deleteMany();
    await BlogPost.deleteMany();
    await Comment.deleteMany();
    await Contact.deleteMany();

    console.log('📝 清空现有数据...');

    // 创建用户（使用 create 以触发 pre save 钩子加密密码）
    const createdUsers = await User.create(users);
    console.log('✅ 用户数据导入成功');

    const adminUser = createdUsers.find(u => u.role === 'admin');

    // 创建项目
    const projectsWithUser = projects.map(p => ({
      ...p,
      createdBy: adminUser._id,
    }));
    await Project.insertMany(projectsWithUser);
    console.log('✅ 项目数据导入成功');

    // 创建博客文章
    const postsWithUser = blogPosts.map(p => ({
      ...p,
      createdBy: adminUser._id,
    }));
    const createdPosts = await BlogPost.insertMany(postsWithUser);
    console.log('✅ 博客文章数据导入成功');

    // 为第一篇文章创建评论
    const commentsWithBlogId = comments.map(c => ({
      ...c,
      blogId: createdPosts[0]._id,
      userId: createdUsers[1]._id,
    }));
    await Comment.insertMany(commentsWithBlogId);
    console.log('✅ 评论数据导入成功');

    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║   ✨ 数据导入成功！                   ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log('📊 统计：');
    console.log(`   - 用户: ${createdUsers.length} 个`);
    console.log(`   - 项目: ${projectsWithUser.length} 个`);
    console.log(`   - 博客文章: ${createdPosts.length} 篇`);
    console.log(`   - 评论: ${commentsWithBlogId.length} 条`);
    console.log('');
    console.log('🔑 测试账号：');
    console.log('   管理员：');
    console.log('     邮箱: admin@example.com');
    console.log('     密码: admin123');
    console.log('   普通用户：');
    console.log('     邮箱: user@example.com');
    console.log('     密码: user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ 数据导入失败:', error);
    process.exit(1);
  }
};

// 删除数据
const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Project.deleteMany();
    await BlogPost.deleteMany();
    await Comment.deleteMany();
    await Contact.deleteMany();

    console.log('✅ 数据删除成功');
    process.exit(0);
  } catch (error) {
    console.error('❌ 数据删除失败:', error);
    process.exit(1);
  }
};

// 根据命令行参数执行
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}


