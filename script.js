console.log("Практична робота 7");
console.log("Варіант 4 — Бібліотека книг + множини");

const books = [
  { title: "Кобзар", author: "Тарас Шевченко", year: 1840, genre: "Поезія", rating: 5 },
  { title: "Лісова пісня", author: "Леся Українка", year: 1911, genre: "Драма", rating: 5 },
  { title: "Захар Беркут", author: "Іван Франко", year: 1883, genre: "Історичний", rating: 4 },
  { title: "Тигролови", author: "Іван Багряний", year: 1944, genre: "Роман", rating: 5 },
  { title: "Місто", author: "Валер'ян Підмогильний", year: 1928, genre: "Роман", rating: 4 },
  { title: "Енеїда", author: "Іван Котляревський", year: 1798, genre: "Поема", rating: 4 }
];

const searchBooks = (query) => {
  if (!query) return [];

  const text = query.toLowerCase();

  return books.filter(book =>
    book.title.toLowerCase().includes(text) ||
    book.author.toLowerCase().includes(text)
  );
};

const filterByGenre = (genre) => {
  return books.filter(book => book.genre === genre);
};

const filterByRating = (minRating) => {
  return books.filter(book => book.rating >= minRating);
};

const topBooks = (limit = 5) => {
  return [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

const averageRating = () => {
  if (books.length === 0) return 0;

  const sum = books.reduce((total, book) => total + book.rating, 0);
  return sum / books.length;
};

const genreStatistics = () => {
  return books.reduce((stats, book) => {
    stats[book.genre] = (stats[book.genre] || 0) + 1;
    return stats;
  }, {});
};

const union = (a, b) => {
  return [...new Set([...a, ...b])];
};

const intersection = (a, b) => {
  return a.filter(item => b.includes(item));
};

const difference = (a, b) => {
  return a.filter(item => !b.includes(item));
};

console.log("Пошук 'Іван':", searchBooks("Іван"));
console.log("Фільтр жанр Роман:", filterByGenre("Роман"));
console.log("Фільтр рейтинг 5:", filterByRating(5));
console.log("Топ книг:", topBooks());
console.log("Середній рейтинг:", averageRating());
console.log("Статистика жанрів:", genreStatistics());

console.log("Union:", union(["Роман", "Драма"], ["Поезія", "Роман"]));
console.log("Intersection:", intersection(["Роман", "Драма"], ["Поезія", "Роман"]));
console.log("Difference:", difference(["Роман", "Драма"], ["Поезія", "Роман"]));