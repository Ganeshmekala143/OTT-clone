// ==========================================================================
// NETFLIX CLONE INTERACTIVE LOGIC (VANILLA JS)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // --- State Variables ---
  let currentProfile = null;
  let activeTab = "home";
  let myList = JSON.parse(localStorage.getItem("netflix_mylist")) || [];
  let featuredMovie = null;
  let heroVideoTimer = null;

  // --- Selectors ---
  const profileSelection = document.getElementById("profile-selection");
  const appContainer = document.getElementById("app-container");
  const mainNavbar = document.getElementById("main-navbar");
  const navAvatar = document.getElementById("nav-avatar");
  const profileMenu = document.getElementById("profile-menu");
  
  // Views
  const homeView = document.getElementById("home-view");
  const searchView = document.getElementById("search-view");
  const mylistView = document.getElementById("mylist-view");
  
  // Search
  const searchContainer = document.getElementById("search-container");
  const searchToggleBtn = document.getElementById("search-toggle-btn");
  const searchInput = document.getElementById("search-input");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const searchResultsGrid = document.getElementById("search-results-grid");
  const mylistGrid = document.getElementById("mylist-grid");

  // Hero Section
  const heroSection = document.getElementById("hero-section");
  const heroBackdrop = document.getElementById("hero-backdrop");
  const heroVideoContainer = document.getElementById("hero-video-container");
  const heroTitle = document.getElementById("hero-title");
  const heroSynopsis = document.getElementById("hero-synopsis");
  const heroPlayBtn = document.getElementById("hero-play-btn");
  const heroInfoBtn = document.getElementById("hero-info-btn");

  // Details Modal
  const detailsModal = document.getElementById("details-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalBanner = document.getElementById("modal-banner");
  const modalTitle = document.getElementById("modal-title");
  const modalPlayBtn = document.getElementById("modal-play-btn");
  const modalMyListBtn = document.getElementById("modal-mylist-btn");
  const modalLikeBtn = document.getElementById("modal-like-btn");
  const modalYear = document.getElementById("modal-year");
  const modalRating = document.getElementById("modal-rating");
  const modalDuration = document.getElementById("modal-duration");
  const modalDescription = document.getElementById("modal-description");
  const modalCast = document.getElementById("modal-cast");
  const modalGenres = document.getElementById("modal-genres");
  const modalEpisodesSection = document.getElementById("modal-episodes-section");
  const modalEpisodesList = document.getElementById("modal-episodes-list");
  const modalRecommendedGrid = document.getElementById("modal-recommended-grid");

  // Custom Video Player
  const customVideoPlayer = document.getElementById("custom-video-player");
  const playerVideo = document.getElementById("player-video");
  const playerControlsOverlay = document.getElementById("player-controls-overlay");
  const playerBackBtn = document.getElementById("player-back-btn");
  const playerMediaTitle = document.getElementById("player-media-title");
  const playerPlayToggle = document.getElementById("player-play-toggle");
  const playerBottomPlayBtn = document.getElementById("player-bottom-play-btn");
  const playerRewindBtn = document.getElementById("player-rewind-btn");
  const playerForwardBtn = document.getElementById("player-forward-btn");
  const playerMuteBtn = document.getElementById("player-mute-btn");
  const playerVolumeSlider = document.getElementById("player-volume-slider");
  const playerFullscreenBtn = document.getElementById("player-fullscreen-btn");
  const timelineContainer = document.getElementById("timeline-container");
  const timelineProgress = document.getElementById("timeline-progress");
  const timelineHandle = document.getElementById("timeline-handle");
  const playerTimeDisplay = document.getElementById("player-time-display");
  const playerSkipIntroBtn = document.getElementById("player-skip-intro-btn");
  const playerSpeedBtn = document.getElementById("player-speed-btn");
  const speedMenu = document.getElementById("speed-menu");

  let currentPlayingMovie = null;
  let playerIdleTimer = null;

  // ==========================================================================
  // PROFILE SELECTION & NAVIGATION ACTIONS
  // ==========================================================================

  // Profile click handler
  document.querySelectorAll(".profile-card[data-profile]").forEach(card => {
    card.addEventListener("click", () => {
      const profile = card.getAttribute("data-profile");
      const avatarUrl = card.querySelector("img").getAttribute("src");
      const name = card.querySelector(".profile-name").textContent;
      
      selectProfile(profile, avatarUrl, name);
    });
  });

  // Switch/Logout profile actions
  document.getElementById("switch-profile-action").addEventListener("click", () => {
    signOut();
  });
  document.getElementById("sign-out-btn").addEventListener("click", () => {
    signOut();
  });

  function selectProfile(profile, avatarUrl, name) {
    currentProfile = profile;
    navAvatar.setAttribute("src", avatarUrl);
    
    // Animate Profile Screen slide/fade out
    profileSelection.classList.remove("active");
    profileSelection.classList.add("fade-out");
    
    setTimeout(() => {
      profileSelection.classList.add("hidden");
      profileSelection.classList.remove("fade-out");
      appContainer.classList.remove("hidden");
      
      // Load app dashboard content
      initDashboard();
    }, 500);
  }

  function signOut() {
    currentProfile = null;
    stopHeroVideo();
    
    appContainer.classList.add("hidden");
    profileSelection.classList.remove("hidden");
    // Trigger tick for class active
    setTimeout(() => {
      profileSelection.classList.add("active");
    }, 10);
  }

  // Navbar scroll background transitions
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      mainNavbar.classList.add("scrolled");
    } else {
      mainNavbar.classList.remove("scrolled");
    }
  });

  // ==========================================================================
  // DASHBOARD RENDER & CATEGORY CAROUSELS
  // ==========================================================================

  function getActiveCatalog() {
    if (currentProfile === "kids") {
      return window.moviesData.filter(m => 
        m.genres.includes("Kids & Family") || 
        m.categories.includes("Kids & Family") || 
        ["G", "TV-Y7", "TV-G"].includes(m.rating)
      );
    }
    return window.moviesData;
  }

  function initDashboard() {
    const catalog = getActiveCatalog();
    // Determine Featured Movie (marked with featured: true, or fallback to first item)
    featuredMovie = catalog.find(m => m.featured) || catalog[0];
    setupHero(featuredMovie);

    // Render navigation default home categories
    renderTab("home");
  }

  function setupHero(movie) {
    heroBackdrop.style.backgroundImage = `url('${movie.backdrop}')`;
    heroBackdrop.style.opacity = "1";
    heroTitle.textContent = movie.title;
    heroSynopsis.textContent = movie.description;

    // Reset video player container
    heroVideoContainer.innerHTML = "";
    stopHeroVideo();

    // Setup buttons click handlers
    heroPlayBtn.onclick = () => playMedia(movie);
    heroInfoBtn.onclick = () => openDetailsModal(movie);

    // Schedule background trailer video playing
    heroVideoTimer = setTimeout(() => {
      playHeroTrailer(movie);
    }, 3000); // 3 seconds delay before playing trailer
  }

  function playHeroTrailer(movie) {
    if (!currentProfile) return; // Guard if user switched profile early
    
    // Create background video element
    const video = document.createElement("video");
    video.src = movie.videoUrl;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;

    video.onplay = () => {
      // Smooth transition from backdrop image to video player
      heroBackdrop.style.opacity = "0.2";
    };

    heroVideoContainer.innerHTML = "";
    heroVideoContainer.appendChild(video);
  }

  function stopHeroVideo() {
    if (heroVideoTimer) clearTimeout(heroVideoTimer);
    heroVideoContainer.innerHTML = "";
    heroBackdrop.style.opacity = "1";
  }

  // Navigation Links View Toggle
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute("data-tab");
      
      // Update UI active link
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // Reset search if active
      closeSearch();

      renderTab(targetTab);
    });
  });

  function renderTab(tabName) {
    activeTab = tabName;
    stopHeroVideo();

    // Toggle View Sections visibility
    if (tabName === "mylist") {
      homeView.classList.add("hidden");
      searchView.classList.add("hidden");
      mylistView.classList.remove("hidden");
      renderMyList();
    } else {
      mylistView.classList.add("hidden");
      searchView.classList.add("hidden");
      homeView.classList.remove("hidden");
      
      // Render filtered rows on Home View
      renderHomeCategories(tabName);
    }
  }

  function renderHomeCategories(tabType) {
    homeView.innerHTML = "";
    
    // Map of Category title names
    let categories = [
      "Trending Now",
      "Popular on Netflix",
      "Action Thrillers",
      "Sci-Fi & Fantasy",
      "Comedies",
      "Documentaries"
    ];

    if (currentProfile === "kids") {
      categories = ["Kids & Family", "Popular on Netflix", "Comedies"];
    }

    // Filter categories depending on active tab type
    if (currentProfile !== "kids") {
      if (tabType === "tv-shows") {
        categories = ["Popular on Netflix", "Sci-Fi & Fantasy", "Comedies", "Documentaries"];
      } else if (tabType === "movies") {
        categories = ["Trending Now", "Action Thrillers", "Sci-Fi & Fantasy", "Comedies", "Documentaries"];
      } else if (tabType === "new-popular") {
        categories = ["Trending Now", "Action Thrillers", "Sci-Fi & Fantasy"];
      }
    }

    const catalog = getActiveCatalog();

    categories.forEach(category => {
      // Filter list of movies fitting category & tab type
      let list = catalog.filter(m => m.categories && m.categories.includes(category));
      
      if (currentProfile !== "kids") {
        if (tabType === "tv-shows") {
          list = list.filter(m => m.type === "TV Show");
        } else if (tabType === "movies") {
          list = list.filter(m => m.type === "Movie");
        } else if (tabType === "new-popular") {
          list = list.filter(m => m.year >= 2025);
        }
      }

      if (list.length === 0) return;

      // Render Row Container
      const rowContainer = document.createElement("section");
      rowContainer.className = "movie-row-container";
      
      const title = document.createElement("h3");
      title.className = "movie-row-title";
      title.textContent = category;
      rowContainer.appendChild(title);

      const rowWrapper = document.createElement("div");
      rowWrapper.className = "movie-row-wrapper";

      const leftArrow = document.createElement("div");
      leftArrow.className = "row-arrow row-arrow-left";
      leftArrow.innerHTML = `<i class="fa-solid fa-chevron-left"></i>`;
      
      const rightArrow = document.createElement("div");
      rightArrow.className = "row-arrow row-arrow-right";
      rightArrow.innerHTML = `<i class="fa-solid fa-chevron-right"></i>`;

      const movieRow = document.createElement("div");
      movieRow.className = "movie-row";

      list.forEach(movie => {
        const card = createMovieCard(movie);
        movieRow.appendChild(card);
      });

      // Arrow Scroll Controls handlers
      leftArrow.onclick = () => {
        movieRow.scrollLeft -= movieRow.offsetWidth * 0.75;
      };
      rightArrow.onclick = () => {
        movieRow.scrollLeft += movieRow.offsetWidth * 0.75;
      };

      rowWrapper.appendChild(leftArrow);
      rowWrapper.appendChild(movieRow);
      rowWrapper.appendChild(rightArrow);
      rowContainer.appendChild(rowWrapper);
      
      homeView.appendChild(rowContainer);
    });

    // Re-verify trailer scheduler if home rendering
    if (tabType === "home" && featuredMovie) {
      setupHero(featuredMovie);
    } else {
      // Shrink/Hide Hero if displaying filtered pages
      heroSection.style.height = "50vh";
    }
  }

  function createMovieCard(movie) {
    const isAdded = myList.includes(movie.id);
    const card = document.createElement("div");
    card.className = "movie-card";
    card.setAttribute("data-id", movie.id);

    card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${movie.poster}" alt="${movie.title}">
      </div>
      <div class="movie-card-hover">
        <div class="hover-video-preview">
          <img src="${movie.backdrop}" alt="${movie.title}">
        </div>
        <div class="hover-info-container">
          <div class="hover-controls">
            <div class="hover-ctrl-left">
              <button class="hover-btn-circle play" title="Play"><i class="fa-solid fa-play"></i></button>
              <button class="hover-btn-circle mylist-toggle" title="Add to List">
                <i class="fa-solid ${isAdded ? 'fa-check' : 'fa-plus'}"></i>
              </button>
              <button class="hover-btn-circle"><i class="fa-regular fa-thumbs-up"></i></button>
            </div>
            <button class="hover-btn-circle info" title="More Info"><i class="fa-solid fa-chevron-down"></i></button>
          </div>
          <div class="hover-meta">
            <span class="hover-match">98% Match</span>
            <span class="hover-rating">${movie.rating}</span>
            <span>${movie.duration}</span>
          </div>
          <div class="hover-genres">
            ${movie.genres.map(g => `<span class="hover-genre-item">${g}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    // Click navigation handlers
    card.querySelector(".play").onclick = (e) => {
      e.stopPropagation();
      playMedia(movie);
    };

    card.querySelector(".mylist-toggle").onclick = (e) => {
      e.stopPropagation();
      toggleMyList(movie.id, e.currentTarget);
    };

    // Open Modal clicks
    card.onclick = () => openDetailsModal(movie);
    card.querySelector(".info").onclick = (e) => {
      e.stopPropagation();
      openDetailsModal(movie);
    };

    return card;
  }

  // ==========================================================================
  // MY LIST STATE CONTROLS
  // ==========================================================================

  function toggleMyList(movieId, btnElement = null) {
    const index = myList.indexOf(movieId);
    if (index === -1) {
      myList.push(movieId);
    } else {
      myList.splice(index, 1);
    }
    localStorage.setItem("netflix_mylist", JSON.stringify(myList));

    // Update active visual button elements on the screen
    const isAdded = myList.includes(movieId);
    
    // Update local card toggles
    document.querySelectorAll(`.movie-card[data-id="${movieId}"] .mylist-toggle i`).forEach(icon => {
      icon.className = `fa-solid ${isAdded ? 'fa-check' : 'fa-plus'}`;
    });

    // Update details modal button if open
    if (detailsModal.getAttribute("data-id") === movieId) {
      modalMyListBtn.querySelector("i").className = `fa-solid ${isAdded ? 'fa-check' : 'fa-plus'}`;
    }

    // Refresh My List page if active
    if (activeTab === "mylist") {
      renderMyList();
    }
  }

  function renderMyList() {
    mylistGrid.innerHTML = "";
    
    const list = getActiveCatalog().filter(m => myList.includes(m.id));

    if (list.length === 0) {
      mylistGrid.innerHTML = `<div class="empty-list-msg" style="padding: 20px; color: var(--text-muted);">You haven't added any titles to your list yet.</div>`;
      return;
    }

    list.forEach(movie => {
      const card = createMovieCard(movie);
      mylistGrid.appendChild(card);
    });
  }

  // ==========================================================================
  // DYNAMIC FILTER SEARCH FUNCTIONALITY
  // ==========================================================================

  searchToggleBtn.addEventListener("click", () => {
    searchContainer.classList.add("active");
    searchInput.focus();
  });

  searchInput.addEventListener("input", (e) => {
    const value = e.target.value.trim().toLowerCase();
    
    if (value.length > 0) {
      searchClearBtn.classList.remove("hidden");
      triggerSearch(value);
    } else {
      closeSearch();
    }
  });

  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    closeSearch();
  });

  // Closes search container on blur if input empty
  document.addEventListener("click", (e) => {
    if (!searchContainer.contains(e.target) && searchInput.value === "") {
      searchContainer.classList.remove("active");
    }
  });

  function triggerSearch(query) {
    stopHeroVideo();
    
    // Hide standard views
    homeView.classList.add("hidden");
    mylistView.classList.add("hidden");
    searchView.classList.remove("hidden");

    searchResultsGrid.innerHTML = "";

    // Filter catalog
    const results = getActiveCatalog().filter(m => {
      return m.title.toLowerCase().includes(query) ||
             m.genres.some(g => g.toLowerCase().includes(query)) ||
             m.cast.some(c => c.toLowerCase().includes(query));
    });

    if (results.length === 0) {
      searchResultsGrid.innerHTML = `<div class="empty-list-msg" style="padding: 20px; color: var(--text-muted);">Your search for "${query}" did not find any matches.</div>`;
      return;
    }

    results.forEach(movie => {
      const card = createMovieCard(movie);
      searchResultsGrid.appendChild(card);
    });
  }

  function closeSearch() {
    searchClearBtn.classList.add("hidden");
    
    if (!searchView.classList.contains("hidden")) {
      searchView.classList.add("hidden");
      renderTab(activeTab);
    }
  }

  // ==========================================================================
  // MOVIE DETAILS MODAL SYSTEM
  // ==========================================================================

  function openDetailsModal(movie) {
    detailsModal.setAttribute("data-id", movie.id);
    detailsModal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Prevent scrolling behind modal

    // Backdrop Banner
    modalBanner.style.backgroundImage = `url('${movie.backdrop}')`;
    modalTitle.textContent = movie.title;
    
    // Meta Rows
    modalYear.textContent = movie.year;
    modalRating.textContent = movie.rating;
    modalDuration.textContent = movie.duration;
    modalDescription.textContent = movie.description;

    // Action buttons
    const isAdded = myList.includes(movie.id);
    modalMyListBtn.querySelector("i").className = `fa-solid ${isAdded ? 'fa-check' : 'fa-plus'}`;
    modalMyListBtn.onclick = () => toggleMyList(movie.id);
    modalPlayBtn.onclick = () => {
      closeDetailsModal();
      playMedia(movie);
    };

    // Cast & Genres
    modalCast.textContent = movie.cast.join(", ");
    modalGenres.textContent = movie.genres.join(", ");

    // TV Show - Episode Details Row
    if (movie.type === "TV Show" && movie.episodes) {
      modalEpisodesSection.classList.remove("hidden");
      renderEpisodes(movie);
    } else {
      modalEpisodesSection.classList.add("hidden");
    }

    // Recommended Titles Grid
    renderRecommended(movie);
  }

  function closeDetailsModal() {
    detailsModal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }

  modalCloseBtn.onclick = closeDetailsModal;

  // Closes modal clicking outside the card
  detailsModal.onclick = (e) => {
    if (e.target === detailsModal) {
      closeDetailsModal();
    }
  };

  function renderEpisodes(movie) {
    modalEpisodesList.innerHTML = "";
    
    movie.episodes.forEach(ep => {
      const epRow = document.createElement("div");
      epRow.className = "episode-row";
      
      epRow.innerHTML = `
        <div class="episode-index">${ep.number}</div>
        <div class="episode-thumb">
          <img src="${movie.backdrop}" alt="${ep.title}">
        </div>
        <div class="episode-info">
          <h4>${ep.title}</h4>
          <p class="episode-summary">${ep.description}</p>
        </div>
        <div class="episode-duration">${ep.duration}</div>
      `;

      epRow.onclick = () => {
        closeDetailsModal();
        playMedia(movie, ep);
      };

      modalEpisodesList.appendChild(epRow);
    });
  }

  function renderRecommended(currentMovie) {
    modalRecommendedGrid.innerHTML = "";
    
    // Find movies sharing similar genres
    const catalog = getActiveCatalog();
    const recommendations = catalog.filter(m => {
      if (m.id === currentMovie.id) return false;
      return m.genres.some(g => currentMovie.genres.includes(g));
    }).slice(0, 3); // Cap at 3 recommended cards

    // Fallback if no matching genres
    const fallbackList = recommendations.length > 0 
      ? recommendations 
      : catalog.filter(m => m.id !== currentMovie.id).slice(0, 3);

    fallbackList.forEach(movie => {
      const isRecAdded = myList.includes(movie.id);
      
      const recCard = document.createElement("div");
      recCard.className = "rec-card";
      
      recCard.innerHTML = `
        <div class="rec-thumb">
          <img src="${movie.backdrop}" alt="${movie.title}">
          <div class="rec-thumb-play"><i class="fa-solid fa-play"></i></div>
        </div>
        <div class="rec-details">
          <div class="rec-meta-row">
            <div class="rec-title-wrap">
              <span class="rec-rating">${movie.rating}</span>
              <span>${movie.year}</span>
            </div>
            <button class="rec-add-btn" title="Add to List">
              <i class="fa-solid ${isRecAdded ? 'fa-check' : 'fa-plus'}"></i>
            </button>
          </div>
          <p class="rec-desc">${movie.description}</p>
        </div>
      `;

      recCard.querySelector(".rec-thumb").onclick = () => {
        closeDetailsModal();
        playMedia(movie);
      };

      recCard.querySelector(".rec-add-btn").onclick = (e) => {
        e.stopPropagation();
        toggleMyList(movie.id);
        const icon = e.currentTarget.querySelector("i");
        const added = myList.includes(movie.id);
        icon.className = `fa-solid ${added ? 'fa-check' : 'fa-plus'}`;
      };

      modalRecommendedGrid.appendChild(recCard);
    });
  }

  // ==========================================================================
  // CUSTOM FULLSCREEN VIDEO PLAYER CONTROLLERS
  // ==========================================================================

  function playMedia(movie, episode = null) {
    currentPlayingMovie = movie;
    stopHeroVideo();

    // Show Player Screen Container
    customVideoPlayer.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    // Set Video Source & Title
    playerVideo.src = movie.videoUrl;
    playerMediaTitle.textContent = episode 
      ? `${movie.title} - S1:E${episode.number} "${episode.title}"`
      : movie.title;

    playerVideo.load();
    playerVideo.play();
    
    // Update play button controls
    updatePlayIcons(true);

    // Initial controls state
    showPlayerControls();
  }

  function closePlayer() {
    playerVideo.pause();
    playerVideo.src = "";
    currentPlayingMovie = null;
    
    customVideoPlayer.classList.add("hidden");
    document.body.style.overflow = "auto";
    
    // Restart hero background loops if home
    if (activeTab === "home" && featuredMovie) {
      setupHero(featuredMovie);
    }
  }

  playerBackBtn.onclick = closePlayer;

  // Toggle playback play/pause state
  function togglePlayState() {
    if (playerVideo.paused) {
      playerVideo.play();
      updatePlayIcons(true);
    } else {
      playerVideo.pause();
      updatePlayIcons(false);
    }
    showPlayerControls();
  }

  playerPlayToggle.onclick = togglePlayState;
  playerBottomPlayBtn.onclick = togglePlayState;
  
  // Click media screen toggles play/pause
  playerVideo.onclick = togglePlayState;

  function updatePlayIcons(isPlaying) {
    const playIconClass = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    playerPlayToggle.querySelector("i").className = playIconClass;
    playerBottomPlayBtn.querySelector("i").className = playIconClass;
  }

  // Rewind & Fast Forward (10s jumps)
  playerRewindBtn.onclick = () => {
    playerVideo.currentTime = Math.max(0, playerVideo.currentTime - 10);
    showPlayerControls();
  };

  playerForwardBtn.onclick = () => {
    playerVideo.currentTime = Math.min(playerVideo.duration, playerVideo.currentTime + 10);
    showPlayerControls();
  };

  // Video Progress Scrub updates
  playerVideo.addEventListener("timeupdate", () => {
    if (!playerVideo.duration) return;
    
    const percentage = (playerVideo.currentTime / playerVideo.duration) * 100;
    timelineProgress.style.width = `${percentage}%`;
    timelineHandle.style.left = `${percentage}%`;

    // Time Indicators: current / total duration
    playerTimeDisplay.textContent = `${formatTime(playerVideo.currentTime)} / ${formatTime(playerVideo.duration)}`;

    // Handle skip intro button visibility (e.g., between 5 seconds and 25 seconds)
    if (playerVideo.currentTime >= 5 && playerVideo.currentTime <= 25) {
      playerSkipIntroBtn.classList.remove("hidden");
    } else {
      playerSkipIntroBtn.classList.add("hidden");
    }
  });

  playerSkipIntroBtn.onclick = () => {
    playerVideo.currentTime = 25; // Skip past intro sequence
    playerSkipIntroBtn.classList.add("hidden");
    showPlayerControls();
  };

  // Scrub Timeline bar clicks
  timelineContainer.onclick = (e) => {
    const rect = timelineContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const ratio = clickX / width;
    
    playerVideo.currentTime = ratio * playerVideo.duration;
    showPlayerControls();
  };

  // Drag scrubber timeline logic
  let isDraggingScrubber = false;

  timelineContainer.addEventListener("mousedown", (e) => {
    isDraggingScrubber = true;
    handleScrubDrag(e);
  });

  window.addEventListener("mousemove", (e) => {
    if (isDraggingScrubber) {
      handleScrubDrag(e);
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDraggingScrubber) {
      isDraggingScrubber = false;
    }
  });

  function handleScrubDrag(e) {
    const rect = timelineContainer.querySelector(".timeline").getBoundingClientRect();
    let ratio = (e.clientX - rect.left) / rect.width;
    ratio = Math.max(0, Math.min(1, ratio));
    
    playerVideo.currentTime = ratio * playerVideo.duration;
    timelineProgress.style.width = `${ratio * 100}%`;
    timelineHandle.style.left = `${ratio * 100}%`;
  }

  // Volume & Mute actions
  playerMuteBtn.onclick = () => {
    playerVideo.muted = !playerVideo.muted;
    updateVolumeUI();
    showPlayerControls();
  };

  playerVolumeSlider.oninput = (e) => {
    playerVideo.volume = e.target.value;
    playerVideo.muted = e.target.value == 0;
    updateVolumeUI();
    showPlayerControls();
  };

  function updateVolumeUI() {
    playerVolumeSlider.value = playerVideo.muted ? 0 : playerVideo.volume;
    
    let iconClass = "fa-solid fa-volume-high";
    if (playerVideo.muted || playerVideo.volume == 0) {
      iconClass = "fa-solid fa-volume-xmark";
    } else if (playerVideo.volume < 0.5) {
      iconClass = "fa-solid fa-volume-low";
    }
    
    playerMuteBtn.querySelector("i").className = iconClass;
  }

  // Speed Settings
  playerSpeedBtn.onclick = (e) => {
    e.stopPropagation();
    speedMenu.classList.toggle("hidden");
  };

  document.querySelectorAll(".speed-menu div[data-speed]").forEach(option => {
    option.onclick = (e) => {
      e.stopPropagation();
      const speed = parseFloat(option.getAttribute("data-speed"));
      playerVideo.playbackRate = speed;

      // Update UI active class
      document.querySelectorAll(".speed-menu div").forEach(opt => opt.classList.remove("active"));
      option.classList.add("active");
      
      playerSpeedBtn.textContent = speed === 1 ? "1x" : `${speed}x`;
      speedMenu.classList.add("hidden");
      showPlayerControls();
    };
  });

  // Hide speed menu if clicked anywhere else
  document.addEventListener("click", () => {
    speedMenu.classList.add("hidden");
  });

  // Fullscreen actions
  playerFullscreenBtn.onclick = () => {
    if (!document.fullscreenElement) {
      customVideoPlayer.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Monitor fullscreen change to swap icon
  document.addEventListener("fullscreenchange", () => {
    const icon = playerFullscreenBtn.querySelector("i");
    if (document.fullscreenElement) {
      icon.className = "fa-solid fa-compress";
    } else {
      icon.className = "fa-solid fa-expand";
    }
  });

  // Helpers: Format seconds to MM:SS or HH:MM:SS
  function formatTime(timeInSeconds) {
    if (isNaN(timeInSeconds)) return "00:00";
    
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;
    
    if (hours > 0) {
      return `${hours}:${formattedMinutes}:${formattedSeconds}`;
    }
    return `${formattedMinutes}:${formattedSeconds}`;
  }

  // Hide controls on idle mouse movements
  function showPlayerControls() {
    playerControlsOverlay.classList.remove("idle");
    customVideoPlayer.style.cursor = "default";
    
    if (playerIdleTimer) clearTimeout(playerIdleTimer);
    
    // Hide controls if video is playing after 3s of stillness
    if (!playerVideo.paused) {
      playerIdleTimer = setTimeout(() => {
        playerControlsOverlay.classList.add("idle");
        customVideoPlayer.style.cursor = "none";
      }, 3000);
    }
  }

  customVideoPlayer.onmousemove = showPlayerControls;
  customVideoPlayer.onmousedown = showPlayerControls;
});
