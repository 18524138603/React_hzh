import Project from '../models/Project.js';

/**
 * @desc    获取所有项目
 * @route   GET /api/projects
 * @access  Public
 */
export const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取单个项目
 * @route   GET /api/projects/:id
 * @access  Public
 */
export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('项目未找到');
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    创建项目
 * @route   POST /api/projects
 * @access  Private (需要登录)
 */
export const createProject = async (req, res, next) => {
  try {
    const { title, description, imageUrl, githubUrl, liveUrl, technologies } = req.body;

    const project = await Project.create({
      title,
      description,
      imageUrl: imageUrl || '',
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      technologies: technologies || [],
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: '项目创建成功',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新项目
 * @route   PUT /api/projects/:id
 * @access  Private (需要登录)
 */
export const updateProject = async (req, res, next) => {
  try {
    const { title, description, imageUrl, githubUrl, liveUrl, technologies } = req.body;

    let project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('项目未找到');
    }

    // 更新字段
    project.title = title !== undefined ? title : project.title;
    project.description = description !== undefined ? description : project.description;
    project.imageUrl = imageUrl !== undefined ? imageUrl : project.imageUrl;
    project.githubUrl = githubUrl !== undefined ? githubUrl : project.githubUrl;
    project.liveUrl = liveUrl !== undefined ? liveUrl : project.liveUrl;
    project.technologies = technologies !== undefined ? technologies : project.technologies;

    const updatedProject = await project.save();

    res.json({
      success: true,
      message: '项目更新成功',
      data: updatedProject,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除项目
 * @route   DELETE /api/projects/:id
 * @access  Private (需要登录)
 */
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('项目未找到');
    }

    await project.deleteOne();

    res.json({
      success: true,
      message: '项目删除成功',
    });
  } catch (error) {
    next(error);
  }
};



