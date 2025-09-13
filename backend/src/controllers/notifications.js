const { Notification } = require('../config/db');

async function listNotifications(req, res, next) {
  try {
    const userId = req.user.id;
    const notifs = await Notification.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
    res.json(notifs);
  } catch (e) { next(e); }
}

async function markRead(req, res, next) {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const n = await Notification.findOne({ where: { id, userId } });
    if (!n) return res.status(404).json({ message: 'Not found' });
    n.read = true;
    await n.save();
    res.json(n);
  } catch (e) { next(e); }
}

module.exports = { listNotifications, markRead };
