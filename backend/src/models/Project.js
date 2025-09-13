const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Project', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    ownerId: { type: DataTypes.UUID, allowNull: false }
  }, { tableName: 'projects' });
};
