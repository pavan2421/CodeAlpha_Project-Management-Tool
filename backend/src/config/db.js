const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

let sequelize;

if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: process.env.DB_SSL === 'true' ? { require: true, rejectUnauthorized: false } : false
    }
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME || 'collab_db',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASS || 'postgres',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      dialect: 'postgres',
      logging: false
    }
  );
}

// Models & associations
const models = {};
models.User = require('../models/User')(sequelize);
models.Project = require('../models/Project')(sequelize);
models.Membership = require('../models/Membership')(sequelize);
models.Column = require('../models/Column')(sequelize);
models.Task = require('../models/Task')(sequelize);
models.Comment = require('../models/Comment')(sequelize);
models.Notification = require('../models/Notification')(sequelize);

// Associations
models.User.hasMany(models.Project, { foreignKey: 'ownerId', as: 'ownedProjects' });
models.Project.belongsTo(models.User, { foreignKey: 'ownerId', as: 'owner' });

models.User.belongsToMany(models.Project, { through: models.Membership, as: 'projects' });
models.Project.belongsToMany(models.User, { through: models.Membership, as: 'members' });

models.Project.hasMany(models.Column, { foreignKey: 'projectId' });
models.Column.belongsTo(models.Project, { foreignKey: 'projectId' });

models.Column.hasMany(models.Task, { foreignKey: 'columnId' });
models.Task.belongsTo(models.Column, { foreignKey: 'columnId' });

models.Project.hasMany(models.Task, { foreignKey: 'projectId' });
models.Task.belongsTo(models.Project, { foreignKey: 'projectId' });

models.User.hasMany(models.Task, { foreignKey: 'assigneeId', as: 'assignedTasks' });
models.Task.belongsTo(models.User, { foreignKey: 'assigneeId', as: 'assignee' });

models.Task.hasMany(models.Comment, { foreignKey: 'taskId' });
models.Comment.belongsTo(models.Task, { foreignKey: 'taskId' });

models.User.hasMany(models.Comment, { foreignKey: 'userId' });
models.Comment.belongsTo(models.User, { foreignKey: 'userId' });

models.User.hasMany(models.Notification, { foreignKey: 'userId' });
models.Notification.belongsTo(models.User, { foreignKey: 'userId' });

module.exports = { sequelize, ...models };
