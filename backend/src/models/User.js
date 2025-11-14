const { Sequelize, DataTypes } = require('sequelize'); // thêm Sequelize
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.ENUM('INACTIVE', 'ACTIVE', 'BLOCKED'), allowNull: false, defaultValue: 'ACTIVE' },
  deleted_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'users',
  timestamps: true,          // bật quản lý createdAt + updatedAt
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  paranoid: true,            // bật soft delete
  deletedAt: 'deleted_at'
});

module.exports = User;
