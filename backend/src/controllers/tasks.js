const { Task } = require('../config/db');
const { emitToProject } = require('../realtime/socket');

async function listTasks(req, res, next) {
  try {
    const { projectId } = req.params;
    const tasks = await Task.findAll({ where: { projectId }, order: [['position', 'ASC']] });
    res.json(tasks);
  } catch (e) { next(e); }
}

async function createTask(req, res, next) {
  try {
    const { projectId } = req.params;
    const { title, description, columnId, assigneeId, dueDate } = req.body;
    const t = await Task.create({ title, description, projectId, columnId, assigneeId, dueDate });
    emitToProject(projectId, 'task:created', t.toJSON());
    res.status(201).json(t);
  } catch (e) { next(e); }
}

async function moveTask(req, res, next) {
  try {
    const { id } = req.params;
    const { columnId, position } = req.body;
    const t = await Task.findByPk(id);
    if (!t) return res.status(404).json({ message: 'Task not found' });
    t.columnId = columnId ?? t.columnId;
    t.position = position ?? t.position;
    await t.save();
    emitToProject(t.projectId, 'task:moved', t.toJSON());
    res.json(t);
  } catch (e) { next(e); }
}

module.exports = { listTasks, createTask, moveTask };
