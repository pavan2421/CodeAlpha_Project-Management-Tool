const jwt = require('jsonwebtoken');
function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, process.env.JWT_SECRET || 'devkey', { expiresIn: '7d' });
}
module.exports = { signToken };
