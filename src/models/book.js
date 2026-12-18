const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const currentYear = new Date().getFullYear();

const Book = sequelize.define(
  'Book',
  {
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Название книги не может быть пустым' },
      },
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [1450],
          msg: 'Год издания не может быть раньше 1450',
        },
        max: {
          args: [currentYear + 1],
          msg: `Год издания не может быть позже ${currentYear + 1}`,
        },
      },
    },
    genre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Жанр книги не может быть пустым' },
      },
    },
    // authorId в модель не добавляем вручную: внешний ключ создаёт ассоциация.
  },
  {
    tableName: 'books',
    timestamps: true,
  },
);

module.exports = Book;
