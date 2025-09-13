const router = require('express').Router();
const { validateRegister, validateLogin, register, login, me } = require('../controllers/auth');
const { auth } = require('../middleware/auth');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/me', auth, me);

module.exports = router;
