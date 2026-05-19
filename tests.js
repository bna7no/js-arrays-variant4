function assertEqual(actual, expected, testName) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);

  if (passed) {
    console.log("✅ " + testName + " passed");
  } else {
    console.error("❌ " + testName + " failed");
    console.log("Expected:", expected);
    console.log("Actual:", actual);
  }
}

assertEqual(searchBooks("Кобзар")[0].title, "Кобзар", "Search by title");
assertEqual(searchBooks("Франко")[0].author, "Іван Франко", "Search by author");

assertEqual(filterByGenre("Роман").length, 2, "Filter by genre");
assertEqual(filterByRating(5).length, 3, "Filter by rating");

assertEqual(topBooks(3).length, 3, "Top 3 books");

assertEqual(Math.round(averageRating()), 5, "Average rating");

assertEqual(genreStatistics()["Роман"], 2, "Genre statistics");

assertEqual(union([1, 2], [2, 3]), [1, 2, 3], "Union test");
assertEqual(intersection([1, 2, 3], [2, 3, 4]), [2, 3], "Intersection test");
assertEqual(difference([1, 2, 3], [2]), [1, 3], "Difference test");