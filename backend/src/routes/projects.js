const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listProjects, createProject, addMember } = require('../controllers/projects');

router.use(auth);
router.get('/', listProjects);
router.post('/', createProject);
router.post('/:id/members', addMember);

module.exports = router;
