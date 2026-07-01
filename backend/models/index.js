const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD || undefined,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false,
  }
);

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = require('./user.model')(sequelize, Sequelize.DataTypes);
db.Project = require('./project.model')(sequelize, Sequelize.DataTypes);
db.Generation = require('./generation.model')(sequelize, Sequelize.DataTypes);
db.Transaction = require('./transaction.model')(sequelize, Sequelize.DataTypes);
db.Style = require('./style.model')(sequelize, Sequelize.DataTypes);

// Associations
db.User.hasMany(db.Project, { foreignKey: 'user_id', onDelete: 'CASCADE' });
db.Project.belongsTo(db.User, { foreignKey: 'user_id' });

db.Project.hasMany(db.Generation, { foreignKey: 'project_id', onDelete: 'CASCADE' });
db.Generation.belongsTo(db.Project, { foreignKey: 'project_id' });

db.User.hasMany(db.Transaction, { foreignKey: 'user_id', onDelete: 'CASCADE' });
db.Transaction.belongsTo(db.User, { foreignKey: 'user_id' });

module.exports = db;
