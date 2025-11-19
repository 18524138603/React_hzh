import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '请提供项目标题'],
      trim: true,
      maxlength: [100, '标题不能超过 100 个字符'],
    },
    description: {
      type: String,
      required: [true, '请提供项目描述'],
      trim: true,
      maxlength: [1000, '描述不能超过 1000 个字符'],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    technologies: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 20;
        },
        message: '技术标签不能超过 20 个',
      },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt
  }
);

// 索引优化
projectSchema.index({ title: 'text', description: 'text' }); // 全文搜索
projectSchema.index({ createdAt: -1 }); // 按创建时间排序

// 转换为 JSON 时格式化
projectSchema.methods.toJSON = function () {
  const project = this.toObject();
  project.id = project._id.toString();
  delete project._id;
  delete project.__v;
  return project;
};

const Project = mongoose.model('Project', projectSchema);

export default Project;



