const { Column } = require('../config/db');

async function listColumns(req, res, next) {
  try {
    const { projectId } = req.params;
    const cols = await Column.findAll({ where: { projectId }, order: [['position', 'ASC']] });
    res.json(cols);
  } catch (e) { next(e); }
}

async function createColumn(req, res, next) {
  try {
    const { projectId } = req.params;
    const { name, position } = req.body;
    const col = await Column.create({ name, position: position || 0, projectId });
    res.status(201).json(col);
  } catch (e) { next(e); }
}

module.exports = { listColumns, createColumn };
