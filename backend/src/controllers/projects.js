const { Project, Membership, Column, User } = require('../config/db');

async function listProjects(req, res, next) {
  try {
    const userId = req.user.id;
    const memberships = await Membership.findAll({ where: { UserId: userId } });
    const memberProjectIds = memberships.map(m => m.ProjectId);
    const projects = await Project.findAll({
      where: { id: memberProjectIds.length ? memberProjectIds : null },
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }]
    });
    res.json(projects);
  } catch (e) { next(e); }
}

async function createProject(req, res, next) {
  try {
    const { name, description } = req.body;
    const ownerId = req.user.id;
    const project = await Project.create({ name, description, ownerId });
    await Membership.create({ UserId: ownerId, ProjectId: project.id, role: 'owner' });
    // default columns
    await Column.bulkCreate([
      { name: 'To Do', position: 0, projectId: project.id },
      { name: 'In Progress', position: 1, projectId: project.id },
      { name: 'Done', position: 2, projectId: project.id }
    ]);
    res.status(201).json(project);
  } catch (e) { next(e); }
}

async function addMember(req, res, next) {
  try {
    const { userId, role } = req.body;
    const projectId = req.params.id;
    const exists = await Membership.findOne({ where: { UserId: userId, ProjectId: projectId } });
    if (exists) return res.status(400).json({ message: 'Already a member' });
    await Membership.create({ UserId: userId, ProjectId: projectId, role: role || 'member' });
    res.json({ ok: true });
  } catch (e) { next(e); }
}

module.exports = { listProjects, createProject, addMember };
