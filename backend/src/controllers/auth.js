const { User } = require('../config/db');
const { body, validationResult } = require('express-validator');
const { signToken } = require('../utils/jwt');

const validateRegister = [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, password } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email in use' });
    const user = await User.create({ name, email, password });
    const token = signToken(user);
    res.json({ user: { id: user.id, name, email }, token });
  } catch (e) { next(e); }
}

const validateLogin = [
  body('email').isEmail(),
  body('password').notEmpty()
];

async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = signToken(user);
    res.json({ user: { id: user.id, name: user.name, email }, token });
  } catch (e) { next(e); }
}

async function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { validateRegister, validateLogin, register, login, me };
