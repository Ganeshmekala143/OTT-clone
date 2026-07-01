const moviesData = [
  {
    id: "cosmic-odyssey",
    title: "Cosmic Odyssey",
    type: "Movie",
    description: "A team of elite astronauts embark on a perilous journey through a newly discovered wormhole in search of a new home for humanity as Earth faces ecological collapse.",
    cast: ["Sarah Connor", "Matthew McConaughey", "Anne Hathaway"],
    genres: ["Sci-Fi", "Adventure", "Drama"],
    year: 2025,
    rating: "PG-13",
    duration: "2h 49m",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    categories: ["Trending Now", "Sci-Fi & Fantasy"],
    featured: true
  },
  {
    id: "shadow-agent",
    title: "Shadow Agent",
    type: "Movie",
    description: "A betrayed black-ops agent must go rogue to expose a deep government conspiracy and clear his name before a lethal team of assassins tracks him down.",
    cast: ["David Miller", "Jessica Alba", "Laurence Fishburne"],
    genres: ["Action", "Thriller"],
    year: 2026,
    rating: "R",
    duration: "1h 58m",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    categories: ["Trending Now", "Action Thrillers"]
  },
  {
    id: "echoes-of-silence",
    title: "Echoes of Silence",
    type: "TV Show",
    description: "When a young boy goes missing from a small coastal town, a web of local secrets, supernatural phenomena, and cold-case mysteries begins to unfold.",
    cast: ["Millie Brown", "Winona Ryder", "David Harbour"],
    genres: ["Mystery", "Sci-Fi", "Drama"],
    year: 2024,
    rating: "TV-MA",
    duration: "4 Seasons",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    categories: ["Popular on Netflix", "Sci-Fi & Fantasy"],
    episodes: [
      { season: 1, number: 1, title: "Chapter One: The Vanishing", duration: "48m", description: "On his way home from a friend's house, Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab." },
      { season: 1, number: 2, title: "Chapter Two: The Weirdo on Maple Street", duration: "55m", description: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about a suspicious phone call." },
      { season: 1, number: 3, title: "Chapter Three: Holly, Jolly", duration: "51m", description: "An increasingly concerned Nancy looks for Barb and finds out Jonathan has been taking photos. Hopper is led to a shocking discovery." }
    ]
  },
  {
    id: "laugh-out-loud",
    title: "Laugh Out Loud",
    type: "TV Show",
    description: "Six young adults navigate the ups and downs of romance, career struggles, and chaotic group dynamics in the heart of New York City.",
    cast: ["Jennifer Aniston", "Courteney Cox", "Matt LeBlanc"],
    genres: ["Comedy", "Romance"],
    year: 2023,
    rating: "TV-14",
    duration: "10 Seasons",
    backdrop: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    categories: ["Popular on Netflix", "Comedies"],
    episodes: [
      { season: 1, number: 1, title: "The Pilot", duration: "22m", description: "Rachel runs away from her wedding and meets the gang at the coffee shop, moving in with Monica." },
      { season: 1, number: 2, title: "The One with the Sonogram", duration: "22m", description: "Ross finds out his ex-wife is pregnant. Monica gets stressed out about her parents coming to dinner." }
    ]
  },
  {
    id: "planet-wild",
    title: "Planet Wild",
    type: "TV Show",
    description: "Embark on an immersive, visual journey across the planet's most extreme habitats, uncovering the resilience and beauty of Earth's diverse wildlife.",
    cast: ["David Attenborough"],
    genres: ["Documentary", "Nature"],
    year: 2026,
    rating: "TV-PG",
    duration: "1 Season",
    backdrop: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    categories: ["Trending Now", "Documentaries"],
    episodes: [
      { season: 1, number: 1, title: "Frozen Worlds", duration: "52m", description: "Explore the ice sheets of the poles, where polar bears and penguins struggle to survive amidst rapid warming." },
      { season: 1, number: 2, title: "Deep Oceans", duration: "58m", description: "Descend into the dark depths of the ocean to discover bizarre creatures that survive without sunlight." }
    ]
  },
  {
    id: "cyberpunk-2099",
    title: "Cyberpunk 2099",
    type: "TV Show",
    description: "In a neon-drenched metropolis controlled by megacorporations, a street kid attempts to survive by becoming an 'edgerunner'—a mercenary outlaw.",
    cast: ["Kenji Sato", "Aria Knight", "Victor Stone"],
    genres: ["Sci-Fi", "Action", "Anime"],
    year: 2025,
    rating: "TV-MA",
    duration: "1 Season",
    backdrop: "assets/cyberpunk_2099.png",
    poster: "assets/cyberpunk_2099.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    categories: ["Trending Now", "Sci-Fi & Fantasy"],
    episodes: [
      { season: 1, number: 1, title: "Neon City", duration: "24m", description: "David is kicked out of school after a cybernetic implant malfunction, leading him to cross paths with Lucy." },
      { season: 1, number: 2, title: "Lucy", duration: "25m", description: "Lucy introduces David to a ragtag group of cybernetically enhanced mercenaries looking for a job." }
    ]
  },
  {
    id: "magic-woods",
    title: "The Magic Woods",
    type: "Movie",
    description: "A whimsical journey through a mystical forest where talking animals guide a lost young girl home, uncovering ancient woodland secrets.",
    cast: ["Baby Fox", "Old Owl", "Lilly Green"],
    genres: ["Kids & Family", "Fantasy", "Animation"],
    year: 2026,
    rating: "G",
    duration: "1h 28m",
    backdrop: "assets/magic_woods.png",
    poster: "assets/magic_woods.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    categories: ["Kids & Family", "Trending Now", "Popular on Netflix"]
  },
  {
    id: "super-kid",
    title: "Super Kid",
    type: "TV Show",
    description: "An ordinary schoolboy gains flight and super-strength after finding a glowing meteorite, using his new powers to protect his hometown.",
    cast: ["Leo Justice", "City Mayor", "Dr. Villain"],
    genres: ["Kids & Family", "Action", "Animation"],
    year: 2025,
    rating: "TV-Y7",
    duration: "2 Seasons",
    backdrop: "assets/super_kid.png",
    poster: "assets/super_kid.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    categories: ["Kids & Family", "Popular on Netflix"],
    episodes: [
      { season: 1, number: 1, title: "The Meteorite", duration: "22m", description: "Leo goes star-gazing and discovers a crash site, waking up the next morning hovering in his bedroom." },
      { season: 1, number: 2, title: "First Mission", duration: "22m", description: "Leo has to save the city's runaway monorail while trying to keep his secret identity from his classmates." }
    ]
  },
  {
    id: "forest-friends",
    title: "Forest Friends",
    type: "TV Show",
    description: "Follow the mischievous, lighthearted antics of a chubby bear, a tiny rabbit, and a clever raccoon as they build a grand treehouse in the woods.",
    cast: ["Barnaby Bear", "Buster Bunny", "Roxy Raccoon"],
    genres: ["Kids & Family", "Comedy", "Animation"],
    year: 2025,
    rating: "TV-G",
    duration: "1 Season",
    backdrop: "assets/forest_friends.png",
    poster: "assets/forest_friends.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    categories: ["Kids & Family", "Comedies"],
    episodes: [
      { season: 1, number: 1, title: "The Treehouse Plan", duration: "11m", description: "Barnaby gathers wood to build a small cabin, but Buster wants to make it a ten-story fortress." },
      { season: 1, number: 2, title: "Berry Trouble", duration: "11m", description: "Roxy coordinates a berry collection operation, but Buster accidentally eats the entire harvest." }
    ]
  },
  {
    id: "eternal-heart",
    title: "Eternal Heart",
    type: "Movie",
    description: "Two star-crossed lovers separated by oceans and decades fight to keep their memories and connection alive through handwritten letters.",
    cast: ["Ryan Gosling", "Rachel McAdams", "James Garner"],
    genres: ["Romance", "Drama"],
    year: 2022,
    rating: "PG-13",
    duration: "2h 4m",
    backdrop: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    categories: ["Popular on Netflix"]
  },
  {
    id: "lethal-velocity",
    title: "Lethal Velocity",
    type: "Movie",
    description: "A former getaway driver is forced back into the game when his brother is taken hostage by an international crime syndicate.",
    cast: ["Vin Diesel", "Paul Walker", "Michelle Rodriguez"],
    genres: ["Action", "Thriller"],
    year: 2024,
    rating: "PG-13",
    duration: "1h 45m",
    backdrop: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    categories: ["Action Thrillers"]
  },
  {
    id: "standup-fever",
    title: "Standup Fever",
    type: "Movie",
    description: "A comedy special featuring sharp observations on parenting, aging, and modern technology in front of a live stadium audience.",
    cast: ["Kevin Hart"],
    genres: ["Comedy", "Standup"],
    year: 2025,
    rating: "R",
    duration: "1h 12m",
    backdrop: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    categories: ["Comedies"]
  },
  {
    id: "the-deep-blue",
    title: "The Deep Blue",
    type: "Movie",
    description: "Investigating the delicate marine ecosystem of the Pacific, this documentary reveals the devastating impact of plastic pollution on ocean life.",
    cast: ["Sylvia Earle", "Barack Obama"],
    genres: ["Documentary", "Science"],
    year: 2023,
    rating: "G",
    duration: "1h 34m",
    backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    categories: ["Documentaries"]
  },
  {
    id: "fantasy-chronicles",
    title: "Fantasy Chronicles",
    type: "TV Show",
    description: "A serial saga following the political rivalries and mythological perils that arise when a long-dormant dragon species returns to the skies.",
    cast: ["Emilia Clarke", "Kit Harington", "Peter Dinklage"],
    genres: ["Sci-Fi", "Drama", "Fantasy"],
    year: 2026,
    rating: "TV-MA",
    duration: "1 Season",
    backdrop: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    categories: ["Popular on Netflix", "Sci-Fi & Fantasy"],
    episodes: [
      { season: 1, number: 1, title: "Return of the Fire", duration: "59m", description: "Tension rises in the kingdom when scouts spot a massive shadow sweeping over the ancient peaks." }
    ]
  },
  {
    id: "chefs-secrets",
    title: "Chef's Secrets",
    type: "TV Show",
    description: "A world-renowned master chef travels to remote regions of the globe to learn the culinary heritage and secret recipes of local grandmothers.",
    cast: ["Gordon Ramsay", "Massimo Bottura"],
    genres: ["Documentary", "Lifestyle"],
    year: 2025,
    rating: "TV-PG",
    duration: "2 Seasons",
    backdrop: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    categories: ["Trending Now", "Documentaries"],
    episodes: [
      { season: 1, number: 1, title: "The Mountain Village", duration: "45m", description: "Journey into the Swiss Alps to prepare a traditional wood-fired cheese dish that has remained unchanged for 300 years." }
    ]
  },
  {
    id: "midnight-shadows",
    title: "Midnight Shadows",
    type: "TV Show",
    description: "A suspenseful serial following a forensic detective who hunts a clever serial killer who only strikes during thunderous rainstorms.",
    cast: ["Cillian Murphy", "Idris Elba"],
    genres: ["Mystery", "Thriller", "Action"],
    year: 2026,
    rating: "TV-MA",
    duration: "1 Season",
    backdrop: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=1200&auto=format&fit=crop",
    poster: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=400&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    categories: ["Action Thrillers", "Trending Now"],
    episodes: [
      { season: 1, number: 1, title: "Raindrops", duration: "50m", description: "Detective Vance arrives at a fresh crime scene that was completely washed clean by the storm, finding a single cryptic card." }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = moviesData;
} else {
  window.moviesData = moviesData;
}
