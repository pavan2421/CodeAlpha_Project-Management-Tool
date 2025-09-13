const { Comment, Task, Notification } = require('../config/db');
const { emitToProject } = require('../realtime/socket');

async function listComments(req, res, next) {
  try {
    const { taskId } = req.params;
    const comments = await Comment.findAll({ where: { taskId }, order: [['createdAt', 'ASC']] });
    res.json(comments);
  } catch (e) { next(e); }
}

async function addComment(req, res, next) {
  try {
    const { taskId } = req.params;
    const { body } = req.body;
    const userId = req.user.id;
    const c = await Comment.create({ body, taskId, userId });
    const task = await Task.findByPk(taskId);
    emitToProject(task.projectId, 'comment:created', c.toJSON());
    // optional notification placeholder
    await Notification.create({ userId: task.assigneeId || userId, type: 'comment', data: { taskId, commentId: c.id } });
    res.status(201).json(c);
  } catch (e) { next(e); }
}

module.exports = { listComments, addComment };
