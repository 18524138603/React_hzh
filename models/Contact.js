import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, '请提供姓名'],
      trim: true,
      maxlength: [100, '姓名不能超过 100 个字符'],
    },
    email: {
      type: String,
      required: [true, '请提供邮箱'],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        '请提供有效的邮箱地址',
      ],
    },
    message: {
      type: String,
      required: [true, '请提供留言内容'],
      trim: true,
      maxlength: [2000, '留言内容不能超过 2000 个字符'],
    },
    status: {
      type: String,
      enum: ['pending', 'read', 'replied'],
      default: 'pending',
    },
    replied: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt
  }
);

// 索引优化
contactSchema.index({ createdAt: -1 }); // 按创建时间排序
contactSchema.index({ status: 1 }); // 按状态查询

// 转换为 JSON 时格式化
contactSchema.methods.toJSON = function () {
  const contact = this.toObject();
  contact.id = contact._id.toString();
  delete contact._id;
  delete contact.__v;
  return contact;
};

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;



