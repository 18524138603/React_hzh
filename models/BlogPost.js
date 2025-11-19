import mongoose from 'mongoose';

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '请提供文章标题'],
      trim: true,
      maxlength: [200, '标题不能超过 200 个字符'],
    },
    content: {
      type: String,
      required: [true, '请提供文章内容'],
      trim: true,
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: [500, '摘要不能超过 500 个字符'],
      default: '',
    },
    author: {
      type: String,
      required: [true, '请提供作者名称'],
      trim: true,
      default: 'Admin',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// 虚拟字段：关联评论
blogPostSchema.virtual('comments', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'blogId',
  justOne: false,
});

// 索引优化
blogPostSchema.index({ title: 'text', content: 'text' }); // 全文搜索
blogPostSchema.index({ createdAt: -1 }); // 按创建时间排序

// 自动生成摘要（如果没有提供）
blogPostSchema.pre('save', function (next) {
  if (!this.excerpt && this.content) {
    // 从 Markdown 内容中提取纯文本前 200 个字符
    const plainText = this.content
      .replace(/[#*`\[\]()]/g, '') // 移除 Markdown 标记
      .replace(/\n+/g, ' ') // 替换换行为空格
      .trim();
    this.excerpt = plainText.substring(0, 200) + (plainText.length > 200 ? '...' : '');
  }
  next();
});

// 删除文章时同时删除所有评论
blogPostSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  await mongoose.model('Comment').deleteMany({ blogId: this._id });
  next();
});

// 转换为 JSON 时格式化
blogPostSchema.methods.toJSON = function () {
  const blogPost = this.toObject();
  blogPost.id = blogPost._id.toString();
  delete blogPost._id;
  delete blogPost.__v;
  return blogPost;
};

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

export default BlogPost;



