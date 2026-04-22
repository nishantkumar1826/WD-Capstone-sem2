export const API_KEY = ""; // Add TMDB API key if you want to use the live API
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://picsum.photos"; // Using Picsum for beautiful distinct dummy photos

export const mockMovies = [
  {
    id: 1,
    title: "Inception",
    name: "Inception",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    backdrop_path: "/seed/inception_backdrop/1280/720",
    poster_path: "/seed/inception_poster/500/750"
  },
  {
    id: 2,
    title: "Interstellar",
    name: "Interstellar",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    backdrop_path: "/seed/interstellar_backdrop/1280/720",
    poster_path: "/seed/interstellar_poster/500/750"
  },
  {
    id: 3,
    title: "The Dark Knight",
    name: "The Dark Knight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    backdrop_path: "/seed/dark_knight_backdrop/1280/720",
    poster_path: "/seed/dark_knight_poster/500/750"
  },
  {
    id: 4,
    title: "Avatar",
    name: "Avatar",
    overview: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization.",
    backdrop_path: "/seed/avatar_backdrop/1280/720",
    poster_path: "/seed/avatar_poster/500/750"
  },
  {
    id: 5,
    title: "The Matrix",
    name: "The Matrix",
    overview: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    backdrop_path: "/seed/matrix_backdrop/1280/720",
    poster_path: "/seed/matrix_poster/500/750"
  },
  {
    id: 6,
    title: "Joker",
    name: "Joker",
    overview: "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure.",
    backdrop_path: "/seed/joker_backdrop/1280/720",
    poster_path: "/seed/joker_poster/500/750"
  },
  {
    id: 7,
    title: "Pulp Fiction",
    name: "Pulp Fiction",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    backdrop_path: "/seed/pulp_fiction_backdrop/1280/720",
    poster_path: "/seed/pulp_fiction_poster/500/750"
  },
  {
    id: 8,
    title: "Fight Club",
    name: "Fight Club",
    overview: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    backdrop_path: "/seed/fight_club_backdrop/1280/720",
    poster_path: "/seed/fight_club_poster/500/750"
  },
  {
    id: 9,
    title: "Forrest Gump",
    name: "Forrest Gump",
    overview: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    backdrop_path: "/seed/forrest_gump_backdrop/1280/720",
    poster_path: "/seed/forrest_gump_poster/500/750"
  },
  {
    id: 10,
    title: "The Shawshank Redemption",
    name: "The Shawshank Redemption",
    overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    backdrop_path: "/seed/shawshank_backdrop/1280/720",
    poster_path: "/seed/shawshank_poster/500/750"
  },
  {
    id: 11,
    title: "Gladiator",
    name: "Gladiator",
    overview: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    backdrop_path: "/seed/gladiator_backdrop/1280/720",
    poster_path: "/seed/gladiator_poster/500/750"
  },
  {
    id: 12,
    title: "The Godfather",
    name: "The Godfather",
    overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    backdrop_path: "/seed/godfather_backdrop/1280/720",
    poster_path: "/seed/godfather_poster/500/750"
  }
];

export const fetchMovies = async (endpoint) => {
  if (!API_KEY) return mockMovies;
  try {
    const request = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}`);
    const data = await request.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return mockMovies;
  }
};
