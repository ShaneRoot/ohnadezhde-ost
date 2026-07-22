/* =============================================
   Playlist Site — О надежде молчи до конца
   ============================================= */

const AUDIO_DIR = "assets/audio/";

const storyQuotes = [
  {
    act: "I",
    text: "Господи, ничего себе! Это же настоящий дворец!",
    context: "Кларк, прибывая в Хартфорд-Хаус",
    mood: "mansion"
  },
  {
    act: "I",
    text: "Словно под сводами особняка поселилось нечто зловещее — и это нечто было связано с самим этим домом и с семьёй, жившей здесь веками.",
    context: "Первые часы в особняке",
    mood: "shadow"
  },
  {
    act: "II",
    text: "Первое впечатление, которое запомнила Кларк, — это глаза. Большие светлые зелёные глаза, которые, не мигая, смотрели на неё — в неё, куда-то даже дальше.",
    context: "Знакомство с Лексой",
    mood: "eyes"
  },
  {
    act: "III",
    text: "Беллами плюс один, а кто этот один — неважно. Этот плюс один никогда не станет «ВЫ».",
    context: "Ужин в Хартфорд-Хаусе",
    mood: "cracks"
  },
  {
    act: "III",
    text: "Никто никогда не приводил Кларк в то состояние бешенства, какое она испытала возле бассейна Хартфордов.",
    context: "У бассейна",
    mood: "storm"
  },
  {
    act: "IV",
    text: "Глядя на Лексу, она вдруг ощутила, что всё давно решено и предначертано.",
    context: "Поле с мечом",
    mood: "fate"
  },
  {
    act: "V",
    text: "Прижимаясь друг к другу, они становились одним целым, которое уже нельзя было разделить.",
    context: "Ночь в Лондоне",
    mood: "love"
  },
  {
    act: "VI",
    text: "Лекса словно знала, какой эффект она производит — и устоять перед ней было невозможно.",
    context: "Между яростью и притяжением",
    mood: "tension"
  },
  {
    act: "VII",
    text: "Я больше не хочу бояться.",
    context: "Лекса, накануне суда",
    mood: "courage"
  },
  {
    act: "VII",
    text: "Когда всё это закончится — я буду ждать тебя.",
    context: "Кларк",
    mood: "waiting"
  },
  {
    act: "VIII",
    text: "Я просто хочу остаться с тобой. Неважно где — в Лондоне или в другом месте.",
    context: "После суда",
    mood: "home"
  },
  {
    act: "VIII",
    text: "Хорошо. Тогда поехали домой.",
    context: "Финал",
    mood: "epilogue"
  }
];

const soundtrackActs = [
  {
    number: "I",
    title: "Until We Meet Again",
    description: "Когда всё ещё кажется возможным.",
    tracks: [
      { number: 1, title: "Possibility", artist: "Lykke Li", audio: "" },
      { number: 2, title: "Ветер меняет направление", artist: "Моя Мишель", audio: "" },
      { number: 3, title: "Take Me to the River", artist: "Kaleida", audio: "" },
      { number: 4, title: "Cloud", artist: "Elias", audio: "" }
    ]
  },
  {
    number: "II",
    title: "Becoming Us",
    description: "Когда чужой человек становится самым важным.",
    tracks: [
      { number: 5, title: "Strange Birds", artist: "Birdy", audio: "" },
      { number: 6, title: "Suspicion", artist: "LP", audio: "" },
      { number: 7, title: "Смотри", artist: "Полина Гагарина", audio: "" },
      { number: 8, title: "Lay All Your Love on Me", artist: "Karen Elson", audio: "" }
    ]
  },
  {
    number: "III",
    title: "Cracks",
    description: "Когда появляются первые трещины.",
    tracks: [
      { number: 9, title: "Трещины", artist: "Бюро", audio: "" },
      { number: 10, title: "Все ещё люди", artist: "Бюро", audio: "" },
      { number: 11, title: "Creep", artist: "Radiohead", audio: "" },
      { number: 12, title: "The Fate of Ophelia", artist: "Taylor Swift", audio: "" }
    ]
  },
  {
    number: "IV",
    title: "Hope",
    description: "Когда любовь оказывается сильнее страха.",
    tracks: [
      { number: 13, title: "Coming Around Again", artist: "Alanis Morissette", audio: "" },
      { number: 14, title: "The Story", artist: "Brandi Carlile", audio: "" },
      { number: 15, title: "Coming Home", artist: "Sigma & Rita Ora", audio: "" },
      { number: 16, title: "Are You All Good", artist: "Breathe", audio: "" }
    ]
  },
  {
    number: "V",
    title: "Love",
    description: "Когда понимаешь, что пути назад уже нет.",
    tracks: [
      { number: 17, title: "The One That You Love", artist: "LP", audio: "" },
      { number: 18, title: "Ты ж меня так любил", artist: "Glebova & Tribeat", audio: "" },
      { number: 19, title: "Only Love Can Hurt Like This", artist: "Paloma Faith", audio: "" },
      { number: 20, title: "Another Love", artist: "Tom Odell", audio: "" },
      { number: 21, title: "Let It Be", artist: "Hayley Kiyoko", audio: "" }
    ]
  },
  {
    number: "VI",
    title: "Falling Apart",
    description: "Когда боль становится громче слов.",
    tracks: [
      { number: 22, title: "Heal", artist: "Tom Odell", audio: "" },
      { number: 23, title: "Wrong", artist: "Ally Hills", audio: "" },
      { number: 24, title: "Space", artist: "Ally Hills", audio: "" },
      { number: 25, title: "Tightrope", artist: "LP", audio: "" }
    ]
  },
  {
    number: "VII",
    title: "Goodbye",
    description: "Когда приходится отпускать.",
    tracks: [
      { number: 26, title: "Happier", artist: "Ed Sheeran", audio: "" },
      { number: 27, title: "Too Good at Goodbyes", artist: "Sam Smith", audio: "" },
      { number: 28, title: "Love in the Dark", artist: "Adele", audio: "" },
      { number: 29, title: "Easy on Me", artist: "Adele", audio: "" }
    ]
  },
  {
    number: "VIII",
    title: "Epilogue",
    description: "После всего, что произошло.",
    tracks: [
      { number: 30, title: "Maybe My Soulmate Died", artist: "iamnotshane", audio: "" },
      { number: 31, title: "Let the World Burn", artist: "Reinaeiry", audio: "" },
      { number: 32, title: "Sleep", artist: "Poets of the Fall", audio: "" }
    ]
  }
];

/* =============================================
   State
   ============================================= */

let currentFilter = "all";
let currentSearch = "";
let selectedTrack = null;
let selectedTrackIndex = -1;
let isPlaying = false;
let allTracksFlat = [];

/* =============================================
   DOM References
   ============================================= */

const dom = {};

function cacheDom() {
  dom.tracklistContainer = document.getElementById("tracklist-container");
  dom.quotesContainer = document.getElementById("quotes-container");
  dom.searchInput = document.getElementById("search-input");
  dom.searchClear = document.getElementById("search-clear");
  dom.filterButtons = document.querySelectorAll(".filter-btn");
  dom.noResults = document.getElementById("no-results");
  dom.miniPlayer = document.getElementById("mini-player");
  dom.miniPlayerCover = document.getElementById("mini-player-cover");
  dom.miniPlayerTitle = document.getElementById("mini-player-title");
  dom.miniPlayerArtist = document.getElementById("mini-player-artist");
  dom.miniPlayerLabel = document.getElementById("mini-player-label");
  dom.miniPlayerPlay = document.getElementById("mini-player-play");
  dom.miniPlayerPrev = document.getElementById("mini-player-prev");
  dom.miniPlayerNext = document.getElementById("mini-player-next");
  dom.miniPlayerClose = document.getElementById("mini-player-close");
  dom.miniPlayerProgress = document.getElementById("mini-player-progress");
  dom.miniPlayerProgressBar = document.getElementById("mini-player-progress-bar");
  dom.audioElement = document.getElementById("audio-element");
  dom.toastContainer = document.getElementById("toast-container");
  dom.backToTop = document.getElementById("back-to-top");
  dom.footerYear = document.getElementById("footer-year");
}

/* =============================================
   Utilities
   ============================================= */

function padNumber(num) {
  return String(num).padStart(2, "0");
}

function getAudioPath(track) {
  if (track.audio) return track.audio;
  return `${AUDIO_DIR}${padNumber(track.number)}.mp3`;
}

function normalizeText(text) {
  return (text || "").toLowerCase().trim();
}

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildFlatTracklist() {
  allTracksFlat = [];
  soundtrackActs.forEach((act) => {
    act.tracks.forEach((track) => {
      allTracksFlat.push({ ...track, actNumber: act.number, actTitle: act.title });
    });
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* =============================================
   Toast Notifications
   ============================================= */

let toastTimeout = null;

function showToast(message) {
  if (!dom.toastContainer) return;

  dom.toastContainer.textContent = message;
  dom.toastContainer.classList.add("is-visible");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    dom.toastContainer.classList.remove("is-visible");
  }, 3500);
}

/* =============================================
   Clipboard & Share
   ============================================= */

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  } catch {
    return false;
  }
}

function copyPageLink() {
  copyToClipboard(window.location.href).then((ok) => {
    showToast(ok ? "Ссылка скопирована." : "Не удалось скопировать ссылку.");
  });
}

async function sharePage() {
  const shareData = {
    title: "О надежде молчи до конца — Original Soundtrack",
    text: "Музыкальный плейлист к истории «О надежде молчи до конца»",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== "AbortError") copyPageLink();
    }
  } else {
    copyPageLink();
  }
}

/* =============================================
   Quotes
   ============================================= */

function createQuoteCard(quote) {
  const card = createElement("blockquote", `quote-card quote-card--${quote.mood} reveal`);
  const text = createElement("p", "quote-card__text", `«${quote.text}»`);
  const meta = createElement("footer", "quote-card__meta");
  const act = createElement("span", "quote-card__act", `ACT ${quote.act}`);
  const context = createElement("span", "quote-card__context", quote.context);

  meta.appendChild(act);
  meta.appendChild(context);
  card.appendChild(text);
  card.appendChild(meta);

  return card;
}

function createActQuoteInterlude(actNumber) {
  const quote = storyQuotes.find((q) => q.act === actNumber);
  if (!quote) return null;

  const interlude = createElement("div", `act-quote act-quote--${quote.mood} reveal`);
  const inner = createElement("blockquote", "act-quote__inner");
  const label = createElement("span", "act-quote__label", `ACT ${quote.act}`);
  const text = createElement("p", "act-quote__text", `«${quote.text}»`);
  const context = createElement("cite", "act-quote__context", quote.context);

  inner.appendChild(label);
  inner.appendChild(text);
  inner.appendChild(context);
  interlude.appendChild(inner);

  return interlude;
}

function renderQuotes() {
  if (!dom.quotesContainer) return;
  dom.quotesContainer.innerHTML = "";
  storyQuotes.forEach((quote) => {
    dom.quotesContainer.appendChild(createQuoteCard(quote));
  });
}

/* =============================================
   Tracklist Rendering
   ============================================= */

function getFilteredActs() {
  if (!soundtrackActs || soundtrackActs.length === 0) return [];

  const query = normalizeText(currentSearch);

  return soundtrackActs
    .filter((act) => currentFilter === "all" || act.number === currentFilter)
    .map((act) => {
      const actMatches =
        query &&
        (normalizeText(act.title).includes(query) ||
          normalizeText(act.description).includes(query) ||
          normalizeText(`ACT ${act.number}`).includes(query));

      const filteredTracks = act.tracks.filter((track) => {
        if (!query) return true;
        if (actMatches) return true;
        return (
          normalizeText(track.title).includes(query) ||
          normalizeText(track.artist).includes(query)
        );
      });

      return { ...act, tracks: filteredTracks };
    })
    .filter((act) => act.tracks.length > 0);
}

function createPlayIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("icon-play");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M8 5v14l11-7z");
  path.setAttribute("fill", "currentColor");
  svg.appendChild(path);

  return svg;
}

function createTrackRow(track, act) {
  const row = createElement("button", "track-row");
  row.type = "button";
  row.dataset.trackNumber = track.number;
  row.setAttribute(
    "aria-label",
    `Воспроизвести: ${track.title}${track.artist ? ` — ${track.artist}` : ""}`
  );

  const number = createElement("span", "track-row__number", padNumber(track.number));
  const info = createElement("div", "track-row__info");
  const title = createElement("span", "track-row__title", track.title);
  info.appendChild(title);

  if (track.artist) {
    info.appendChild(createElement("span", "track-row__artist", track.artist));
  }

  const playBtn = createElement("span", "track-row__play");
  playBtn.appendChild(createPlayIcon());

  row.appendChild(number);
  row.appendChild(info);
  row.appendChild(playBtn);

  row.addEventListener("click", () => selectTrack(track, act));

  return row;
}

function createActCard(act) {
  const card = createElement("article", "act-card reveal");
  card.id = `act-${act.number}`;
  card.dataset.act = act.number;

  const header = createElement("header", "act-card__header");
  header.appendChild(createElement("span", "act-card__label", `ACT ${act.number}`));
  header.appendChild(createElement("h3", "act-card__title", act.title));
  header.appendChild(createElement("p", "act-card__description", act.description));
  header.appendChild(
    createElement("span", "act-card__count", `${act.tracks.length} ${getTrackWord(act.tracks.length)}`)
  );

  const trackList = createElement("div", "act-card__tracks");
  act.tracks.forEach((track) => trackList.appendChild(createTrackRow(track, act)));

  card.appendChild(header);
  card.appendChild(trackList);

  return card;
}

function getTrackWord(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod100 >= 11 && mod100 <= 19) return "треков";
  if (mod10 === 1) return "трек";
  if (mod10 >= 2 && mod10 <= 4) return "трека";
  return "треков";
}

function renderTracklist() {
  if (!dom.tracklistContainer) return;

  dom.tracklistContainer.innerHTML = "";
  const acts = getFilteredActs();
  const showInterludes = currentFilter === "all" && !currentSearch;

  if (acts.length === 0) {
    dom.noResults.hidden = false;
    return;
  }

  dom.noResults.hidden = true;

  acts.forEach((act) => {
    if (showInterludes) {
      const interlude = createActQuoteInterlude(act.number);
      if (interlude) dom.tracklistContainer.appendChild(interlude);
    }
    dom.tracklistContainer.appendChild(createActCard(act));
  });

  highlightPlayingTrack();
  initRevealObserver();
}

function highlightPlayingTrack() {
  document.querySelectorAll(".track-row").forEach((row) => {
    row.classList.toggle(
      "track-row--active",
      selectedTrack && Number(row.dataset.trackNumber) === selectedTrack.number
    );
  });
}

/* =============================================
   Audio Player
   ============================================= */

function updatePlayButtonState() {
  if (!dom.miniPlayerPlay) return;
  const playIcon = dom.miniPlayerPlay.querySelector(".icon-play-svg");
  const pauseIcon = dom.miniPlayerPlay.querySelector(".icon-pause-svg");
  if (playIcon) playIcon.hidden = isPlaying;
  if (pauseIcon) pauseIcon.hidden = !isPlaying;
  dom.miniPlayerPlay.setAttribute("aria-label", isPlaying ? "Пауза" : "Воспроизвести");
}

function updateProgressBar() {
  if (!dom.audioElement || !dom.miniPlayerProgressBar) return;
  const { currentTime, duration } = dom.audioElement;
  const percent = duration ? (currentTime / duration) * 100 : 0;
  dom.miniPlayerProgressBar.style.width = `${percent}%`;
  if (dom.miniPlayerProgress) {
    dom.miniPlayerProgress.setAttribute("aria-valuenow", Math.round(percent));
  }
}

function selectTrack(track, act, autoPlay = true) {
  const actData = act || { number: track.actNumber, title: track.actTitle };
  selectedTrack = { ...track, actNumber: actData.number, actTitle: actData.title };
  selectedTrackIndex = allTracksFlat.findIndex((t) => t.number === track.number);

  updateMiniPlayer();
  showMiniPlayer();
  highlightPlayingTrack();

  if (!dom.audioElement) return;

  const src = getAudioPath(track);
  dom.audioElement.src = src;
  dom.audioElement.load();

  if (autoPlay) {
    dom.audioElement.play().then(() => {
      isPlaying = true;
      updatePlayButtonState();
    }).catch(() => {
      isPlaying = false;
      updatePlayButtonState();
      showToast(`Добавьте файл ${padNumber(track.number)}.mp3 в папку assets/audio/`);
    });
  }
}

function togglePlayPause() {
  if (!dom.audioElement || !selectedTrack) return;

  if (isPlaying) {
    dom.audioElement.pause();
    isPlaying = false;
  } else {
    if (!dom.audioElement.src) {
      selectTrack(selectedTrack, null, true);
      return;
    }
    dom.audioElement.play().then(() => {
      isPlaying = true;
    }).catch(() => {
      showToast(`Добавьте файл ${padNumber(selectedTrack.number)}.mp3 в папку assets/audio/`);
    });
  }
  updatePlayButtonState();
}

function playAdjacent(direction) {
  if (allTracksFlat.length === 0) return;

  let nextIndex = selectedTrackIndex + direction;
  if (nextIndex < 0) nextIndex = allTracksFlat.length - 1;
  if (nextIndex >= allTracksFlat.length) nextIndex = 0;

  const next = allTracksFlat[nextIndex];
  const act = soundtrackActs.find((a) => a.number === next.actNumber);
  selectTrack(next, act, true);
}

function seekAudio(event) {
  if (!dom.audioElement || !dom.miniPlayerProgress) return;
  const rect = dom.miniPlayerProgress.getBoundingClientRect();
  const clientX = event.clientX ?? event.touches?.[0]?.clientX;
  if (clientX == null) return;
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  if (dom.audioElement.duration) {
    dom.audioElement.currentTime = ratio * dom.audioElement.duration;
  }
  updateProgressBar();
}

function updateMiniPlayer() {
  if (!selectedTrack || !dom.miniPlayer) return;

  dom.miniPlayerTitle.textContent = selectedTrack.title;
  dom.miniPlayerArtist.textContent =
    selectedTrack.artist || `ACT ${selectedTrack.actNumber} — ${selectedTrack.actTitle}`;

  if (dom.miniPlayerLabel) {
    dom.miniPlayerLabel.textContent = `Now playing · ${formatTime(dom.audioElement?.currentTime || 0)}`;
  }
}

function showMiniPlayer() {
  if (!dom.miniPlayer) return;
  dom.miniPlayer.classList.add("is-visible");
  dom.miniPlayer.setAttribute("aria-hidden", "false");
  document.body.classList.add("has-mini-player");
}

function hideMiniPlayer() {
  if (!dom.miniPlayer) return;
  if (dom.audioElement) {
    dom.audioElement.pause();
    dom.audioElement.removeAttribute("src");
  }
  isPlaying = false;
  updatePlayButtonState();
  dom.miniPlayer.classList.remove("is-visible");
  dom.miniPlayer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("has-mini-player");
  selectedTrack = null;
  selectedTrackIndex = -1;
  highlightPlayingTrack();
}

function initAudioPlayer() {
  if (!dom.audioElement) return;

  dom.audioElement.addEventListener("timeupdate", () => {
    updateProgressBar();
    if (dom.miniPlayerLabel && selectedTrack) {
      dom.miniPlayerLabel.textContent = `Now playing · ${formatTime(dom.audioElement.currentTime)}`;
    }
  });

  dom.audioElement.addEventListener("ended", () => {
    isPlaying = false;
    updatePlayButtonState();
    playAdjacent(1);
  });

  dom.audioElement.addEventListener("play", () => {
    isPlaying = true;
    updatePlayButtonState();
  });

  dom.audioElement.addEventListener("pause", () => {
    isPlaying = false;
    updatePlayButtonState();
  });

  dom.audioElement.addEventListener("error", () => {
    isPlaying = false;
    updatePlayButtonState();
  });
}

/* =============================================
   Search & Filter
   ============================================= */

function handleSearchInput() {
  currentSearch = dom.searchInput.value;
  dom.searchClear.hidden = !currentSearch;
  renderTracklist();
}

function clearSearch() {
  dom.searchInput.value = "";
  currentSearch = "";
  dom.searchClear.hidden = true;
  renderTracklist();
  dom.searchInput.focus();
}

function handleFilterClick(btn) {
  dom.filterButtons.forEach((b) => {
    b.classList.remove("is-active");
    b.setAttribute("aria-pressed", "false");
  });
  btn.classList.add("is-active");
  btn.setAttribute("aria-pressed", "true");
  currentFilter = btn.dataset.filter;
  renderTracklist();
}

/* =============================================
   Smooth Scroll & Animations
   ============================================= */

function smoothScrollTo(target) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
}

let revealObserver = null;

function initRevealObserver() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elements = document.querySelectorAll(".reveal:not(.is-visible)");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => revealObserver.observe(el));
}

function initStaticReveal() {
  document.querySelectorAll(".reveal-static").forEach((el) => {
    el.classList.add("is-visible");
  });
}

function handleScroll() {
  if (!dom.backToTop) return;
  dom.backToTop.classList.toggle("is-visible", window.scrollY > 600);
}

function initImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      img.classList.add("img-fallback");
      img.removeAttribute("src");
    });
  });
}

/* =============================================
   Event Bindings
   ============================================= */

function bindEvents() {
  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => smoothScrollTo(btn.dataset.scroll));
  });

  document.getElementById("btn-copy-link")?.addEventListener("click", copyPageLink);
  document.getElementById("btn-share")?.addEventListener("click", sharePage);
  dom.backToTop?.addEventListener("click", () => smoothScrollTo("#hero"));

  dom.searchInput?.addEventListener("input", handleSearchInput);
  dom.searchClear?.addEventListener("click", clearSearch);

  dom.filterButtons?.forEach((btn) => {
    btn.addEventListener("click", () => handleFilterClick(btn));
  });

  dom.miniPlayerPlay?.addEventListener("click", togglePlayPause);
  dom.miniPlayerPrev?.addEventListener("click", () => playAdjacent(-1));
  dom.miniPlayerNext?.addEventListener("click", () => playAdjacent(1));
  dom.miniPlayerClose?.addEventListener("click", hideMiniPlayer);

  dom.miniPlayerProgress?.addEventListener("click", seekAudio);
  dom.miniPlayerProgress?.addEventListener("keydown", (e) => {
    if (!dom.audioElement?.duration) return;
    const step = dom.audioElement.duration * 0.05;
    if (e.key === "ArrowRight") {
      dom.audioElement.currentTime = Math.min(dom.audioElement.duration, dom.audioElement.currentTime + step);
      updateProgressBar();
    }
    if (e.key === "ArrowLeft") {
      dom.audioElement.currentTime = Math.max(0, dom.audioElement.currentTime - step);
      updateProgressBar();
    }
  });

  window.addEventListener("scroll", handleScroll, { passive: true });
}

/* =============================================
   Init
   ============================================= */

function init() {
  try {
    cacheDom();
    buildFlatTracklist();
    bindEvents();
    initAudioPlayer();
    renderQuotes();
    renderTracklist();
    initStaticReveal();
    initRevealObserver();
    initImageFallbacks();

    if (dom.footerYear) {
      dom.footerYear.textContent = new Date().getFullYear();
    }

    handleScroll();
  } catch (err) {
    console.error("Playlist site init error:", err);
  }
}

document.addEventListener("DOMContentLoaded", init);
