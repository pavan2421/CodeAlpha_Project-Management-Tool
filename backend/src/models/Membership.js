const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Membership', {
    role: { type: DataTypes.ENUM('owner', 'admin', 'member'), defaultValue: 'member' }
  }, { tableName: 'memberships' });
};
