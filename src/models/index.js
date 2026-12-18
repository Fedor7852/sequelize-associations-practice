const Author = require('./author');
const Book = require('./book');

// Одна книга принадлежит одному автору, а автор может написать много книг.
// Внешний ключ authorId хранится в таблице books — на стороне «ребёнка».
const authorForeignKey = {
  name: 'authorId',
  allowNull: false,
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
};

Author.hasMany(Book, {
  as: 'books',
  foreignKey: authorForeignKey,
});

Book.belongsTo(Author, {
  as: 'author',
  foreignKey: authorForeignKey,
});

module.exports = { Author, Book };
