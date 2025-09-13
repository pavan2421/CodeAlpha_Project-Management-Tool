const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Task', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: { type: DataTypes.STRING, defaultValue: 'todo' },
    position: { type: DataTypes.INTEGER, defaultValue: 0 },
    dueDate: { type: DataTypes.DATE },
    projectId: { type: DataTypes.UUID, allowNull: false },
    columnId: { type: DataTypes.UUID, allowNull: false },
    assigneeId: { type: DataTypes.UUID }
  }, { tableName: 'tasks' });
};
