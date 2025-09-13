const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Column', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    position: { type: DataTypes.INTEGER, defaultValue: 0 },
    projectId: { type: DataTypes.UUID, allowNull: false }
  }, { tableName: 'columns' });
};
