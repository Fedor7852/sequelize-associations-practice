const { sequelize, storage } = require('./database');
const { Author, Book } = require('./models');

// Демонстрационные данные: у каждого автора несколько связанных книг.
const authorsData = [
  {
    name: 'Александр Пушкин',
    country: 'Россия',
    books: [
      { title: 'Руслан и Людмила', year: 1820, genre: 'поэма' },
      { title: 'Евгений Онегин', year: 1833, genre: 'роман в стихах' },
      { title: 'Капитанская дочка', year: 1836, genre: 'исторический роман' },
    ],
  },
  {
    name: 'Антуан де Сент-Экзюпери',
    country: 'Франция',
    books: [
      { title: 'Ночной полёт', year: 1931, genre: 'роман' },
      { title: 'Планета людей', year: 1939, genre: 'роман-эссе' },
      { title: 'Маленький принц', year: 1943, genre: 'философская сказка' },
    ],
  },
];

function printAuthorsWithBooks(authors) {
  console.log(
    "\nЖадная загрузка Author.findAll({ include: [{ model: Book, as: 'books' }] }):",
  );

  for (const author of authors) {
    console.log(
      `\nАвтор #${author.id}: ${author.name} (${author.country}) — книг: ${author.books.length}`,
    );

    for (const book of author.books) {
      console.log(
        `  • «${book.title}», ${book.year} г., жанр: ${book.genre} (book.authorId = ${book.authorId})`,
      );
    }
  }
}

async function main() {
  try {
    await sequelize.authenticate();
    console.log(`Подключение к SQLite установлено: ${storage}`);

    // Пересоздаёт таблицы authors и books с учётом внешнего ключа.
    await sequelize.sync({ force: true });
    console.log(
      'Синхронизация выполнена: таблицы authors и books созданы заново.',
    );

    let createdBooksCount = 0;

    for (const { books, ...authorFields } of authorsData) {
      const author = await Author.create(authorFields);

      for (const bookFields of books) {
        // Специальный метод экземпляра Author, созданный ассоциацией hasMany.
        // Sequelize сам подставит authorId созданного автора.
        await author.createBook(bookFields);
        createdBooksCount += 1;
      }

      // Ещё один специальный метод hasMany: подсчёт связанных записей.
      const booksCount = await author.countBooks();
      console.log(
        `Автор #${author.id} «${author.name}»: createBook() создал книг — ${booksCount}; countBooks() вернул ${booksCount}.`,
      );
    }

    console.log(
      `\nСоздано записей: авторов — ${authorsData.length}, книг — ${createdBooksCount}.`,
    );

    // Жадная загрузка: книги авторов приходят вместе с родительскими строками.
    const authorsWithBooks = await Author.findAll({
      include: [
        {
          model: Book,
          as: 'books',
        },
      ],
      order: [
        ['id', 'ASC'],
        [{ model: Book, as: 'books' }, 'year', 'ASC'],
      ],
    });

    printAuthorsWithBooks(authorsWithBooks);
  } finally {
    await sequelize.close();
    console.log('\nСоединение с базой данных закрыто.');
  }
}

main().catch((error) => {
  console.error('\nОшибка выполнения приложения:');
  console.error(error);
  process.exitCode = 1;
});
