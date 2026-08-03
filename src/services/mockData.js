/**
 * Demo movie catalog — works without TMDB API key or .env file.
 * Images load from TMDB CDN (public, no auth required).
 */

const GENRES = {
  action: { id: 28, name: 'Action' },
  adventure: { id: 12, name: 'Adventure' },
  animation: { id: 16, name: 'Animation' },
  comedy: { id: 35, name: 'Comedy' },
  crime: { id: 80, name: 'Crime' },
  drama: { id: 18, name: 'Drama' },
  fantasy: { id: 14, name: 'Fantasy' },
  horror: { id: 27, name: 'Horror' },
  romance: { id: 10749, name: 'Romance' },
  scifi: { id: 878, name: 'Science Fiction' },
  thriller: { id: 53, name: 'Thriller' },
};

/** Full demo catalog */
export const MOCK_MOVIES = [
  {
    id: 157336,
    title: 'Interstellar',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    overview:
      'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.',
    poster_path: '/gEU2QniWuE4x9tilRBt2pGkX5ua.jpg',
    backdrop_path: '/xJH8m5nfUmB1SF1Lie4ZZPkqOk1.jpg',
    vote_average: 8.4,
    release_date: '2014-11-05',
    genre_ids: [18, 878],
    genres: [GENRES.drama, GENRES.scifi],
    runtime: 169,
    budget: 165000000,
    revenue: 677471339,
    production_companies: [{ id: 1, name: 'Legendary Pictures' }, { id: 2, name: 'Syncopy' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'zSWdZVtXT7E' }],
    },
    credits: {
      cast: [
        { id: 1, name: 'Matthew McConaughey', character: 'Cooper', profile_path: '/fbVvuuNf0glWH4B03gK6Ms9Q5KP.jpg' },
        { id: 2, name: 'Anne Hathaway', character: 'Brand', profile_path: '/qf0IlPaQXV2ZSZW5ouUk2ceZBfQ.jpg' },
        { id: 3, name: 'Jessica Chastain', character: 'Murph', profile_path: '/jnlGNZ6KOLJRhDl0Xvi9kH6i6J.jpg' },
      ],
    },
    categories: ['trending', 'popular', 'topRated'],
  },
  {
    id: 155,
    title: 'The Dark Knight',
    tagline: 'Why So Serious?',
    overview:
      'Batman raises the stakes in his war on crime with the help of Lt. Gordon and District Attorney Harvey Dent, but a criminal mastermind known as the Joker wreaks havoc on Gotham.',
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_path: '/hkBaDkMFb2MQq3X0n8I3XUtifJ6.jpg',
    vote_average: 8.5,
    release_date: '2008-07-16',
    genre_ids: [28, 80, 18],
    genres: [GENRES.action, GENRES.crime, GENRES.drama],
    runtime: 152,
    budget: 185000000,
    revenue: 1004558444,
    production_companies: [{ id: 3, name: 'Warner Bros.' }, { id: 4, name: 'Legendary Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'EXeTwQWrcwY' }],
    },
    credits: {
      cast: [
        { id: 4, name: 'Christian Bale', character: 'Bruce Wayne / Batman', profile_path: '/4D0PpNI0kmP8MbKMIYV1Tg5U4K9.jpg' },
        { id: 5, name: 'Heath Ledger', character: 'Joker', profile_path: '/5Y5jz0Bs4cerWRNFPWYCDsUPKSg.jpg' },
        { id: 6, name: 'Aaron Eckhart', character: 'Harvey Dent', profile_path: '/7rJ5aplGq8o0j5Y2N2e1o0o0o0o0.jpg' },
      ],
    },
    categories: ['trending', 'popular', 'topRated'],
  },
  {
    id: 27205,
    title: 'Inception',
    tagline: 'Your mind is the scene of the crime.',
    overview:
      'Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible.',
    poster_path: '/9gk7admuEOdlyWmw3nDSRBOJCb.jpg',
    backdrop_path: '/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    vote_average: 8.4,
    release_date: '2010-07-15',
    genre_ids: [28, 878, 53],
    genres: [GENRES.action, GENRES.scifi, GENRES.thriller],
    runtime: 148,
    budget: 160000000,
    revenue: 836836967,
    production_companies: [{ id: 2, name: 'Syncopy' }, { id: 3, name: 'Warner Bros.' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'YoHD9XEInc0' }],
    },
    credits: {
      cast: [
        { id: 7, name: 'Leonardo DiCaprio', character: 'Cobb', profile_path: '/wo2hJpn04vbtmh0BbuutBcaMR1W.jpg' },
        { id: 8, name: 'Joseph Gordon-Levitt', character: 'Arthur', profile_path: '/4Uq0c7Zt5X5X5X5X5X5X5X5X5X5X.jpg' },
        { id: 9, name: 'Ellen Page', character: 'Ariadne', profile_path: '/sWgBZzAVuH7Z2Q8Q8Q8Q8Q8Q8Q8Q.jpg' },
      ],
    },
    categories: ['trending', 'popular', 'topRated'],
  },
  {
    id: 19995,
    title: 'Avatar',
    tagline: 'Enter the world of Pandora.',
    overview:
      'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
    poster_path: '/jRXYjXNq0Cs2TCJjLk6epKwf5c.jpg',
    backdrop_path: '/sUOr7HHXHp6tFKRy5P3btmS0fM7.jpg',
    vote_average: 7.6,
    release_date: '2009-12-15',
    genre_ids: [28, 12, 14, 878],
    genres: [GENRES.action, GENRES.adventure, GENRES.fantasy, GENRES.scifi],
    runtime: 162,
    budget: 237000000,
    revenue: 2923706026,
    production_companies: [{ id: 5, name: '20th Century Fox' }, { id: 6, name: 'Lightstorm Entertainment' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: '5PSNL1qE6VY' }],
    },
    credits: {
      cast: [
        { id: 10, name: 'Sam Worthington', character: 'Jake Sully', profile_path: '/7Sy3to9aVp8N9wVxFJKLFyC3c.jpg' },
        { id: 11, name: 'Zoe Saldaña', character: 'Neytiri', profile_path: '/i0d1K8yFq6y0k8y0k8y0k8y0k8y0.jpg' },
      ],
    },
    categories: ['popular', 'topRated'],
  },
  {
    id: 299536,
    title: 'Avengers: Infinity War',
    tagline: 'An entire universe. Once and for all.',
    overview:
      'As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos.',
    poster_path: '/7WsyChQLEftFiDOVTGkv3hFhyyt.jpg',
    backdrop_path: '/lmZFxXFNkTq2nO5sug2Fd1GiBsl.jpg',
    vote_average: 8.3,
    release_date: '2018-04-25',
    genre_ids: [28, 12, 878],
    genres: [GENRES.action, GENRES.adventure, GENRES.scifi],
    runtime: 149,
    budget: 300000000,
    revenue: 2052415039,
    production_companies: [{ id: 7, name: 'Marvel Studios' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: '6ZfuNTqbHE8' }],
    },
    credits: {
      cast: [
        { id: 12, name: 'Robert Downey Jr.', character: 'Tony Stark', profile_path: '/5qHNjhtj6tifihkeieLb5iuu1sX.jpg' },
        { id: 13, name: 'Chris Evans', character: 'Steve Rogers', profile_path: '/3bOGNsHlrswhy79ru0VIgg5i2J5.jpg' },
      ],
    },
    categories: ['trending', 'popular'],
  },
  {
    id: 550,
    title: 'Fight Club',
    tagline: 'Mischief. Mayhem. Soap.',
    overview:
      'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.',
    poster_path: '/pB8BM7pdQ2A4IsF3qvF4D2d0n7.jpg',
    backdrop_path: '/52Ax0HxSEePrRZ114UU0fWqVAbM.jpg',
    vote_average: 8.4,
    release_date: '1999-10-15',
    genre_ids: [18, 53],
    genres: [GENRES.drama, GENRES.thriller],
    runtime: 139,
    budget: 63000000,
    revenue: 100853753,
    production_companies: [{ id: 8, name: 'Fox 2000 Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'SUXWAEX2jlg' }],
    },
    credits: {
      cast: [
        { id: 14, name: 'Brad Pitt', character: 'Tyler Durden', profile_path: '/cckcYc2v0yh1tc894Q7eajljpDb.jpg' },
        { id: 15, name: 'Edward Norton', character: 'The Narrator', profile_path: '/5XBzD5GlT3u2j0TZ0KX0HvXqZqZ.jpg' },
      ],
    },
    categories: ['topRated'],
  },
  {
    id: 680,
    title: 'Pulp Fiction',
    tagline: "You won't know the facts until you've seen the fiction.",
    overview:
      'A burger-loving hit man, his philosophical partner, a drug-addled gangster\'s moll and a washed-up boxer converge in this sprawling, comedic crime caper.',
    poster_path: '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop_path: '/suaEOtz1Sx5MnoG05Fu8p0n0l5Q.jpg',
    vote_average: 8.5,
    release_date: '1994-09-10',
    genre_ids: [80, 18],
    genres: [GENRES.crime, GENRES.drama],
    runtime: 154,
    budget: 8000000,
    revenue: 213928762,
    production_companies: [{ id: 9, name: 'Miramax' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 's7EdQdDwaPk' }],
    },
    credits: {
      cast: [
        { id: 16, name: 'John Travolta', character: 'Vincent Vega', profile_path: '/f2dwrjQZ0P6hKJsR7X9gs9Y7T2l.jpg' },
        { id: 17, name: 'Samuel L. Jackson', character: 'Jules Winnfield', profile_path: '/nCJJ3NVksYNxIznmMtPfe6mQ1nW.jpg' },
      ],
    },
    categories: ['topRated'],
  },
  {
    id: 13,
    title: 'Forrest Gump',
    tagline: 'The world will never be the same once you see it through the eyes of Forrest Gump.',
    overview:
      'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do.',
    poster_path: '/arw2vcBveWOJqY7w2W7qJQX8JQX.jpg',
    backdrop_path: '/7c9UVPPiQPlqwe3RZdQx4m8M1.jpg',
    vote_average: 8.5,
    release_date: '1994-06-23',
    genre_ids: [35, 18, 10749],
    genres: [GENRES.comedy, GENRES.drama, GENRES.romance],
    runtime: 142,
    budget: 55000000,
    revenue: 677387716,
    production_companies: [{ id: 3, name: 'Warner Bros.' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'bLvqoHBptjg' }],
    },
    credits: {
      cast: [
        { id: 18, name: 'Tom Hanks', character: 'Forrest Gump', profile_path: '/xndWFsBlClOJYTkwA9sR1k2OJYT.jpg' },
      ],
    },
    categories: ['topRated', 'popular'],
  },
  {
    id: 238,
    title: 'The Godfather',
    tagline: 'An offer you can\'t refuse.',
    overview:
      'Spanning the years 1945 to 1955, the chronicle of the fictional Italian-American Corleone crime family.',
    poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    backdrop_path: '/tmU7GeKVybMWFButWEGlW20GaWm.jpg',
    vote_average: 8.7,
    release_date: '1972-03-14',
    genre_ids: [18, 80],
    genres: [GENRES.drama, GENRES.crime],
    runtime: 175,
    budget: 6000000,
    revenue: 245066411,
    production_companies: [{ id: 10, name: 'Paramount Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'UaVTIH8mujA' }],
    },
    credits: {
      cast: [
        { id: 19, name: 'Marlon Brando', character: 'Don Vito Corleone', profile_path: '/fu5vEUHGxw4m4Fn8m7i2t4D4h5Y.jpg' },
        { id: 20, name: 'Al Pacino', character: 'Michael Corleone', profile_path: '/2daC5D8nbK6O4n0N0s0c0c0c0c0c0.jpg' },
      ],
    },
    categories: ['topRated'],
  },
  {
    id: 12445,
    title: 'Harry Potter and the Deathly Hallows: Part 2',
    tagline: 'It all ends here.',
    overview:
      'Harry, Ron and Hermione continue their quest to vanquish the evil Voldemort once and for all.',
    poster_path: '/1O7iDi9QUWP6Tp4b4Sr3MWPGiUp.jpg',
    backdrop_path: '/n0lh9id8yaaz8xxjky8p2qx1uw.jpg',
    vote_average: 8.1,
    release_date: '2011-07-12',
    genre_ids: [14, 12],
    genres: [GENRES.fantasy, GENRES.adventure],
    runtime: 130,
    budget: 125000000,
    revenue: 1341511219,
    production_companies: [{ id: 11, name: 'Warner Bros.' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'mxCg8X0Z2Xo' }],
    },
    credits: {
      cast: [
        { id: 21, name: 'Daniel Radcliffe', character: 'Harry Potter', profile_path: '/EmEm5JLS4jHpBaaN5eL0jZoFk.jpg' },
        { id: 22, name: 'Emma Watson', character: 'Hermione Granger', profile_path: '/A14iDnnlLH3lGiRD6vFz0S0qS.jpg' },
      ],
    },
    categories: ['popular'],
  },
  {
    id: 10195,
    title: 'Shutter Island',
    tagline: 'Some places never let you go.',
    overview:
      'World War II soldier-turned-U.S. Marshal Teddy Daniels investigates the disappearance of a patient from a hospital for the criminally insane.',
    poster_path: '/kve20tXwZpo2aMX48QAvwp4k4Jq.jpg',
    backdrop_path: '/5vHssUeVe25bMROfIj2Cj0D0UjO.jpg',
    vote_average: 8.2,
    release_date: '2010-02-14',
    genre_ids: [18, 53, 9648],
    genres: [GENRES.drama, GENRES.thriller],
    runtime: 138,
    budget: 80000000,
    revenue: 294804195,
    production_companies: [{ id: 3, name: 'Warner Bros.' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: '5iaYLCIT5kE' }],
    },
    credits: {
      cast: [
        { id: 7, name: 'Leonardo DiCaprio', character: 'Teddy Daniels', profile_path: '/wo2hJpn04vbtmh0BbuutBcaMR1W.jpg' },
        { id: 23, name: 'Mark Ruffalo', character: 'Chuck Aule', profile_path: '/z3dvNh_nPSHwF3C780g4ZRXR8b1.jpg' },
      ],
    },
    categories: ['trending'],
  },
  {
    id: 106646,
    title: 'The Wolf of Wall Street',
    tagline: 'Earn. Spend. Party.',
    overview:
      'A New York stockbroker refuses to cooperate in a large securities fraud case involving corruption on Wall Street.',
    poster_path: '/34OGjFEbHj0TY3rsAfpU4tMta2L.jpg',
    backdrop_path: '/pWH9aKwacmqc4KX9F1R8U82P23F.jpg',
    vote_average: 8.0,
    release_date: '2013-12-25',
    genre_ids: [80, 18, 35],
    genres: [GENRES.crime, GENRES.drama, GENRES.comedy],
    runtime: 180,
    budget: 100000000,
    revenue: 392000694,
    production_companies: [{ id: 12, name: 'Red Granite Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'iszwueLCX4Q' }],
    },
    credits: {
      cast: [
        { id: 7, name: 'Leonardo DiCaprio', character: 'Jordan Belfort', profile_path: '/wo2hJpn04vbtmh0BbuutBcaMR1W.jpg' },
        { id: 24, name: 'Jonah Hill', character: 'Donnie Azoff', profile_path: '/2Na4Ln2UADtAfk6aVzreku6MXJ.jpg' },
      ],
    },
    categories: ['popular'],
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    tagline: 'The world forever changes.',
    overview:
      'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    poster_path: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop_path: '/fm6KqXpk3M4HVze78oHss0Vfa8.jpg',
    vote_average: 8.1,
    release_date: '2023-07-19',
    genre_ids: [18, 36],
    genres: [GENRES.drama],
    runtime: 181,
    budget: 100000000,
    revenue: 975000000,
    production_companies: [{ id: 2, name: 'Syncopy' }, { id: 13, name: 'Universal Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'uYPbbksjX8o' }],
    },
    credits: {
      cast: [
        { id: 25, name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', profile_path: '/nlCFCsNoN2H2slgfH3OpSzuul3.jpg' },
        { id: 26, name: 'Emily Blunt', character: 'Kitty Oppenheimer', profile_path: '/7iK8xK9m9m9m9m9m9m9m9m9m9m9.jpg' },
      ],
    },
    categories: ['trending', 'topRated', 'upcoming'],
  },
  {
    id: 346698,
    title: 'Barbie',
    tagline: 'She\'s everything. He\'s just Ken.',
    overview:
      'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.',
    poster_path: '/iuFNMS8U5cb6xfzi51DbwmZnyCa.jpg',
    backdrop_path: '/ctMYS7o7wtYTFNsGsVIVgsuAwp4.jpg',
    vote_average: 7.0,
    release_date: '2023-07-19',
    genre_ids: [35, 12, 14],
    genres: [GENRES.comedy, GENRES.adventure, GENRES.fantasy],
    runtime: 114,
    budget: 145000000,
    revenue: 1446000000,
    production_companies: [{ id: 3, name: 'Warner Bros.' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'pBk4NYhWNMM' }],
    },
    credits: {
      cast: [
        { id: 27, name: 'Margot Robbie', character: 'Barbie', profile_path: '/eFuDNT93nK3WYn2RzAu1Pm4Rwrg.jpg' },
        { id: 28, name: 'Ryan Gosling', character: 'Ken', profile_path: '/5LUm05nSPf0LyXTCHX6eiY2D6Xu.jpg' },
      ],
    },
    categories: ['popular', 'upcoming'],
  },
  {
    id: 569094,
    title: 'Spider-Man: Across the Spider-Verse',
    tagline: 'It\'s how you wear the mask that matters.',
    overview:
      'After reuniting with Gwen Stacy, Brooklyn\'s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.',
    poster_path: '/8Vt6mWEReuy4Of61NJnPFm9K8G.jpg',
    backdrop_path: '/4HodYYKEIsg2Pyek6NicowhFdVi.jpg',
    vote_average: 8.4,
    release_date: '2023-05-31',
    genre_ids: [16, 28, 12, 878],
    genres: [GENRES.animation, GENRES.action, GENRES.adventure, GENRES.scifi],
    runtime: 140,
    budget: 100000000,
    revenue: 690897910,
    production_companies: [{ id: 14, name: 'Sony Pictures Animation' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'cqGjhVWRA7U' }],
    },
    credits: {
      cast: [
        { id: 29, name: 'Shameik Moore', character: 'Miles Morales', profile_path: '/l0k0zYvCPO4u3mp3O6beSk5NFHj.jpg' },
      ],
    },
    categories: ['trending', 'upcoming'],
  },
  {
    id: 667538,
    title: 'Transformers: Rise of the Beasts',
    tagline: 'Unite or fall.',
    overview:
      'When a new threat capable of destroying the entire planet emerges, Optimus Prime and the Autobots must team up with a powerful faction known as the Maximals.',
    poster_path: '/iqOwHeLLyIfMVDIxoMp2l2F3Q4.jpg',
    backdrop_path: '/9n2tJBplPbgR2ca05hS5CKXxvM2.jpg',
    vote_average: 7.2,
    release_date: '2023-06-07',
    genre_ids: [28, 12, 878],
    genres: [GENRES.action, GENRES.adventure, GENRES.scifi],
    runtime: 127,
    budget: 195000000,
    revenue: 441128057,
    production_companies: [{ id: 15, name: 'Paramount Pictures' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'itnqEauWQZM' }],
    },
    credits: {
      cast: [
        { id: 30, name: 'Anthony Ramos', character: 'Noah Diaz', profile_path: '/5X5X5X5X5X5X5X5X5X5X5X5X5X.jpg' },
      ],
    },
    categories: ['upcoming'],
  },
  {
    id: 447365,
    title: 'Guardians of the Galaxy Vol. 3',
    tagline: 'One last ride.',
    overview:
      'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and one of their own.',
    poster_path: '/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg',
    backdrop_path: '/5Y5YzViRmE9a6Pf7lpWatYSGSk.jpg',
    vote_average: 7.9,
    release_date: '2023-05-03',
    genre_ids: [878, 12, 28],
    genres: [GENRES.scifi, GENRES.adventure, GENRES.action],
    runtime: 150,
    budget: 250000000,
    revenue: 845555000,
    production_companies: [{ id: 7, name: 'Marvel Studios' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'u3V5KDHRQvk' }],
    },
    credits: {
      cast: [
        { id: 31, name: 'Chris Pratt', character: 'Peter Quill', profile_path: '/5C0C0C0C0C0C0C0C0C0C0C0C0C0C.jpg' },
      ],
    },
    categories: ['upcoming'],
  },
  {
    id: 603692,
    title: 'John Wick: Chapter 4',
    tagline: 'No way back. One way out.',
    overview:
      'With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.',
    poster_path: '/vZloFAK7NmvMGKE7CVgWFGy8Gd7.jpg',
    backdrop_path: '/7I6VUdPj6tQECNHdviJkUHD2uHd.jpg',
    vote_average: 7.7,
    release_date: '2023-03-22',
    genre_ids: [28, 53, 80],
    genres: [GENRES.action, GENRES.thriller, GENRES.crime],
    runtime: 169,
    budget: 100000000,
    revenue: 440157245,
    production_companies: [{ id: 16, name: 'Lionsgate' }],
    videos: {
      results: [{ type: 'Trailer', site: 'YouTube', key: 'qEVUtrk8_B4' }],
    },
    credits: {
      cast: [
        { id: 32, name: 'Keanu Reeves', character: 'John Wick', profile_path: '/4E036Sk3Q1EzGk4WXs0y0C0C0C0C.jpg' },
      ],
    },
    categories: ['trending', 'upcoming'],
  },
];

const PAGE_SIZE = 6;

function toListItem(movie) {
  const { categories, genres, runtime, budget, revenue, tagline, production_companies, videos, credits, ...rest } = movie;
  return rest;
}

function paginate(items, page) {
  const start = (page - 1) * PAGE_SIZE;
  const results = items.slice(start, start + PAGE_SIZE);
  return {
    results,
    page,
    total_pages: Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
    total_results: items.length,
  };
}

function delay(data, ms = 300) {
  return new Promise((resolve) => setTimeout(() => resolve({ data }), ms));
}

export function getMockTrending(page = 1) {
  const items = MOCK_MOVIES.filter((m) => m.categories.includes('trending')).map(toListItem);
  return delay(paginate(items, page));
}

export function getMockPopular(page = 1) {
  const items = MOCK_MOVIES.filter((m) => m.categories.includes('popular')).map(toListItem);
  return delay(paginate(items, page));
}

export function getMockTopRated(page = 1) {
  const items = MOCK_MOVIES.filter((m) => m.categories.includes('topRated')).map(toListItem);
  return delay(paginate(items, page));
}

export function getMockUpcoming(page = 1) {
  const items = MOCK_MOVIES.filter((m) => m.categories.includes('upcoming')).map(toListItem);
  return delay(paginate(items, page));
}

export function getMockMovieDetails(id) {
  const movie = MOCK_MOVIES.find((m) => m.id === Number(id));
  if (!movie) return Promise.reject(new Error('Movie not found'));

  const similar = MOCK_MOVIES.filter((m) => m.id !== movie.id)
    .slice(0, 6)
    .map(toListItem);

  const { categories, ...details } = movie;
  return delay({
    ...details,
    similar: { results: similar },
  });
}

export function getMockSearch(query, page = 1) {
  const q = query.trim().toLowerCase();
  const items = MOCK_MOVIES.filter(
    (m) => m.title.toLowerCase().includes(q) || m.overview.toLowerCase().includes(q),
  ).map(toListItem);
  return delay(paginate(items, page));
}

export function getMockSimilar(id, page = 1) {
  const items = MOCK_MOVIES.filter((m) => m.id !== Number(id)).map(toListItem);
  return delay(paginate(items, page));
}
