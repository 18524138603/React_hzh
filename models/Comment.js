import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    blogId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'BlogPost',
      required: [true, '请提供博客文章 ID'],
    },
    author: {
      type: String,
      required: [true, '请提供作者名称'],
      trim: true,
      maxlength: [50, '作者名称不能超过 50 个字符'],
    },
    content: {
      type: String,
      required: [true, '请提供评论内容'],
      trim: true,
      maxlength: [1000, '评论内容不能超过 1000 个字符'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt
  }
);

// 索引优化
commentSchema.index({ blogId: 1, createdAt: -1 }); // 按文章和创建时间查询

// 转换为 JSON 时格式化
commentSchema.methods.toJSON = function () {
  const comment = this.toObject();
  comment.id = comment._id.toString();
  delete comment._id;
  delete comment.__v;
  return comment;
};

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;



