const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listTasks, createTask, moveTask } = require('../controllers/tasks');

router.use(auth);
router.get('/:projectId', listTasks);
router.post('/:projectId', createTask);
router.patch('/:id/move', moveTask);

module.exports = router;
