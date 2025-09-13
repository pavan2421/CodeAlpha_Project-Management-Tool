const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listColumns, createColumn } = require('../controllers/columns');

router.use(auth);
router.get('/:projectId', listColumns);
router.post('/:projectId', createColumn);

module.exports = router;
