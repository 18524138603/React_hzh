import Contact from '../models/Contact.js';

/**
 * @desc    提交联系表单
 * @route   POST /api/contact
 * @access  Public
 */
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: '您的留言已提交成功，我们会尽快回复您！',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取所有联系表单（管理员）
 * @route   GET /api/contact
 * @access  Private/Admin
 */
export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取单个联系表单（管理员）
 * @route   GET /api/contact/:id
 * @access  Private/Admin
 */
export const getContactById = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error('联系表单未找到');
    }

    // 标记为已读
    if (contact.status === 'pending') {
      contact.status = 'read';
      await contact.save();
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除联系表单（管理员）
 * @route   DELETE /api/contact/:id
 * @access  Private/Admin
 */
export const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error('联系表单未找到');
    }

    await contact.deleteOne();

    res.json({
      success: true,
      message: '联系表单删除成功',
    });
  } catch (error) {
    next(error);
  }
};



