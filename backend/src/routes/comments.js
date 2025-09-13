const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listComments, addComment } = require('../controllers/comments');

router.use(auth);
router.get('/:taskId', listComments);
router.post('/:taskId', addComment);

module.exports = router;
