const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listNotifications, markRead } = require('../controllers/notifications');

router.use(auth);
router.get('/', listNotifications);
router.patch('/:id/read', markRead);

module.exports = router;
