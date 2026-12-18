const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Author = sequelize.define(
  'Author',
  {
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Имя автора не может быть пустым' },
      },
    },
    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Страна автора не может быть пустой' },
      },
    },
  },
  {
    tableName: 'authors',
    timestamps: true,
  },
);

module.exports = Author;
