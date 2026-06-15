/* ============================================
   Movie dataset
   Each movie has: id, title, year, genres (array),
   tags (array of descriptive keywords), rating
   ============================================ */

const MOVIES = [
  { id: 1, title: "The Shawshank Redemption", year: 1994, genres: ["Drama"], tags: ["prison", "friendship", "hope", "redemption"], rating: 9.3 },
  { id: 2, title: "The Dark Knight", year: 2008, genres: ["Action", "Crime", "Drama"], tags: ["superhero", "vigilante", "morally-complex", "crime-city"], rating: 9.0 },
  { id: 3, title: "Inception", year: 2010, genres: ["Sci-Fi", "Action", "Thriller"], tags: ["dreams", "heist", "mind-bending", "twist-ending"], rating: 8.8 },
  { id: 4, title: "Parasite", year: 2019, genres: ["Drama", "Thriller"], tags: ["class-divide", "dark-comedy", "social-commentary", "twist-ending"], rating: 8.6 },
  { id: 5, title: "The Grand Budapest Hotel", year: 2014, genres: ["Comedy", "Drama"], tags: ["whimsical", "ensemble-cast", "stylized", "quirky"], rating: 8.1 },
  { id: 6, title: "Mad Max: Fury Road", year: 2015, genres: ["Action", "Adventure", "Sci-Fi"], tags: ["post-apocalyptic", "chase", "high-octane", "visually-stunning"], rating: 8.1 },
  { id: 7, title: "Spirited Away", year: 2001, genres: ["Animation", "Fantasy", "Adventure"], tags: ["coming-of-age", "magical-world", "studio-ghibli", "whimsical"], rating: 8.6 },
  { id: 8, title: "The Social Network", year: 2010, genres: ["Drama", "Biography"], tags: ["tech", "rivalry", "ambition", "dialogue-driven"], rating: 7.7 },
  { id: 9, title: "Knives Out", year: 2019, genres: ["Mystery", "Comedy", "Crime"], tags: ["whodunit", "ensemble-cast", "twist-ending", "dark-comedy"], rating: 7.9 },
  { id: 10, title: "Interstellar", year: 2014, genres: ["Sci-Fi", "Drama", "Adventure"], tags: ["space", "family", "time", "mind-bending"], rating: 8.7 },
  { id: 11, title: "La La Land", year: 2016, genres: ["Musical", "Drama", "Romance"], tags: ["dreams", "ambition", "bittersweet", "visually-stunning"], rating: 8.0 },
  { id: 12, title: "Get Out", year: 2017, genres: ["Horror", "Thriller", "Mystery"], tags: ["social-commentary", "twist-ending", "tense", "dark-comedy"], rating: 7.7 },
  { id: 13, title: "The Princess Bride", year: 1987, genres: ["Adventure", "Comedy", "Romance"], tags: ["whimsical", "quotable", "fairy-tale", "adventure"], rating: 8.0 },
  { id: 14, title: "Whiplash", year: 2014, genres: ["Drama", "Music"], tags: ["ambition", "mentor-rivalry", "tense", "dialogue-driven"], rating: 8.5 },
  { id: 15, title: "Coco", year: 2017, genres: ["Animation", "Family", "Fantasy"], tags: ["family", "coming-of-age", "magical-world", "heartfelt"], rating: 8.4 },
  { id: 16, title: "Arrival", year: 2016, genres: ["Sci-Fi", "Drama", "Mystery"], tags: ["aliens", "time", "mind-bending", "quiet-tension"], rating: 7.9 },
  { id: 17, title: "The Big Lebowski", year: 1998, genres: ["Comedy", "Crime"], tags: ["quirky", "ensemble-cast", "quotable", "dark-comedy"], rating: 8.1 },
  { id: 18, title: "Toy Story", year: 1995, genres: ["Animation", "Family", "Adventure"], tags: ["friendship", "heartfelt", "coming-of-age", "ensemble-cast"], rating: 8.3 },
  { id: 19, title: "No Country for Old Men", year: 2007, genres: ["Crime", "Drama", "Thriller"], tags: ["morally-complex", "tense", "quiet-tension", "chase"], rating: 8.1 },
  { id: 20, title: "Everything Everywhere All at Once", year: 2022, genres: ["Sci-Fi", "Comedy", "Action"], tags: ["multiverse", "family", "mind-bending", "high-octane"], rating: 7.8 },
];

const ALL_GENRES = [...new Set(MOVIES.flatMap((m) => m.genres))].sort();
const ALL_TAGS = [...new Set(MOVIES.flatMap((m) => m.tags))].sort();
