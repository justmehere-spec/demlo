/* =====================================================================
   PERSONALIZE YOUR BIRTHDAY WEBSITE HERE
   Change the text and filenames in this section. Keep quotation marks.
   Put each media file in its matching folder (images/, videos/, audio/).
   ===================================================================== */

// Birthday details
const HER_NAME = "JENNIFER";
const BIRTHDAY_GREETING = "Happy Birthday";
const INTRO_GREETING = "A day just for you";
const PERSONAL_LETTER = `I hope your birthday is filled with the same warmth and happiness you bring to everyone around you.

Thank you for all the laughter, kindness, and little moments that make life better. I hope this next year brings you everything you have been wishing for, and more.

You deserve to feel celebrated today and every day.`;
const FINAL_BIRTHDAY_MESSAGE = "Wishing you the loveliest birthday and a year full of beautiful things.";
const HIDDEN_SURPRISE_MESSAGE = "The best part of every day is getting to share a little piece of it with you. Happy birthday! I FUCKING MISS YOU!!!! PLEASE BE MY BESTFRIEND AGAIN!!";

// Add one object per image. The filename must match the file inside images/.
const PHOTOS = [
  { filename: "jennyp1.jpeg", caption: "wow you were definitely feeling sexy here" },
  { filename: "jennyp2.jpeg", caption: "sexy jenny OMG!!" },
  { filename: "jennyp4.jpeg", caption: "hehehehe" },
  { filename: "jennyp5.jpeg", caption: "flower girl🤭 " },
  { filename: "jennyp6.jpeg", caption: "eiiiii chilll err🤭 " },
  { filename: "jennyp7.jpeg", caption: "not sorry for this btw🤭🙃 " },
  { filename: "jennyp8.jpeg" },
  { filename: "jennyp9.jpeg",caption: "what were you about to say"},
  { filename: "jennyp10.jpeg", caption: "so much for i don't have any pictures🤧😒 " },
  { filename: "jennyp11.jpeg"},

];

// Add one object per video. The filename must match the file inside videos/.
const VIDEOS = [
  { filename: "jennyv1.mp4", description: "awww she's wearing a liverpool jersey" },
  { filename: "jennyv2.mp4", description: "wowwwwwwww" },
  { filename: "jennyv3.mp4", description: "you definitely thought you were Cardi B here" },
  { filename: "jennyv4.mp4"},
  { filename: "jennyv5.mp4", description: "LOOK AT THE GLOWWWW UPPPPP!!!!!😍😍😍😍"},
  { filename: "jennyv6.mp4"},
  { filename: "jennyv7.mp4"},
  { filename: "jennyv8.mp4"},
  { filename: "jennyv9.mp4", description: "SEXY JENNYYYYY!!!😍"},
  { filename: "jennyv10.mp4", description: "DAmnnnnn she still sexyyy"},
  { filename: "jennyv11.mp4", description: "OMGGGGGG she's tooo sexyyyy!!😍"},
  { filename: "jennyv12.mp4", description: "Some lover girl bi oooooo 🥲"},
  { filename: "jennyv13.mp4", description: "When tf did you start wearing makeup😳😍"},
  { filename: "jennyv14.mp4"},
  { filename: "jennyv15.mp4"}
];

// Change this to the name of your MP3 file inside audio/.
const BACKGROUND_MUSIC_FILENAME = "jennifer.mp3";

/* =====================================================================
   WEBSITE LOGIC — You usually do not need to edit below this line.
   ===================================================================== */

const byId = (id) => document.getElementById(id);

function renderBirthdayDetails() {
  document.title = `${BIRTHDAY_GREETING}, ${HER_NAME}!`;
  byId("greeting").textContent = BIRTHDAY_GREETING;
  byId("her-name").textContent = HER_NAME;
  byId("eyebrow").textContent = INTRO_GREETING;
  byId("final-message").textContent = FINAL_BIRTHDAY_MESSAGE;
  byId("letter-to").textContent = `Dear ${HER_NAME},`;
  byId("letter-body").textContent = PERSONAL_LETTER;
}

function renderPhotos() {
  const gallery = byId("photo-gallery");
  byId("photo-count").textContent = `${PHOTOS.length} ${PHOTOS.length === 1 ? "memory" : "memories"}`;
  if (PHOTOS.length === 0) {
    gallery.innerHTML = '<p class="empty-card">Add your photos in the PHOTOS list near the top of script.js.</p>';
    return;
  }
  PHOTOS.forEach(({ filename, caption }) => {
    const figure = document.createElement("figure");
    figure.className = "photo-card";
    const image = document.createElement("img");
    image.src = `images/${filename}`;
    image.alt = caption;
    image.loading = "lazy";
    image.onerror = () => {
      image.alt = `Photo not found: images/${filename}`;
      image.style.visibility = "hidden";
      figure.querySelector("figcaption").textContent = `Add images/${filename} to show this photo`;
      figure.classList.add("missing-media");
    };
    const captionElement = document.createElement("figcaption");
    captionElement.textContent = caption;
    figure.append(image, captionElement);
    gallery.append(figure);
  });
}

function renderVideos() {
  const gallery = byId("video-gallery");
  byId("video-count").textContent = `${VIDEOS.length} ${VIDEOS.length === 1 ? "video" : "videos"}`;
  if (VIDEOS.length === 0) {
    gallery.innerHTML = '<p class="empty-card">Add your videos in the VIDEOS list near the top of script.js.</p>';
    return;
  }
  VIDEOS.forEach(({ filename, description }) => {
    const article = document.createElement("article");
    article.className = "video-card";
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-label", description);
    const source = document.createElement("source");
    source.src = `videos/${filename}`;
    source.type = filename.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    video.append(source);
    const descriptionElement = document.createElement("p");
    descriptionElement.textContent = description;
    article.append(video, descriptionElement);
    gallery.append(article);
  });
}

function setupLetter() {
  const button = byId("envelope-button");
  const letter = byId("letter-paper");
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.classList.toggle("is-open", open);
    letter.hidden = !open;
    byId("envelope-hint").textContent = open ? "Close your letter" : "Open your letter";
  });
}

function setupSurprise() {
  byId("surprise-button").addEventListener("click", (event) => {
    const message = byId("surprise-message");
    message.textContent = HIDDEN_SURPRISE_MESSAGE;
    message.hidden = false;
    event.currentTarget.textContent = "Your surprise is right here";
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function setupMusicPlayer() {
  const audio = byId("birthday-audio");
  const playButton = byId("music-toggle");
  const progress = byId("music-progress");
  const volume = byId("music-volume");
  audio.src = `audio/${BACKGROUND_MUSIC_FILENAME}`;
  audio.volume = Number(volume.value);

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        byId("music-status").textContent = "Now playing";
      } catch {
        byId("music-status").textContent = `Add audio/${BACKGROUND_MUSIC_FILENAME}`;
      }
    } else {
      audio.pause();
      byId("music-status").textContent = "Paused";
    }
  });
  audio.addEventListener("play", () => {
    byId("play-icon").textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Pause background music");
    playButton.title = "Pause music";
  });
  audio.addEventListener("pause", () => {
    byId("play-icon").textContent = "▶";
    playButton.setAttribute("aria-label", "Play background music");
    playButton.title = "Play music";
  });
  audio.addEventListener("loadedmetadata", () => {
    byId("duration").textContent = formatTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    byId("current-time").textContent = formatTime(audio.currentTime);
    progress.value = audio.duration ? String((audio.currentTime / audio.duration) * 100) : "0";
  });
  audio.addEventListener("error", () => {
    byId("music-status").textContent = `Add audio/${BACKGROUND_MUSIC_FILENAME}`;
  });
  progress.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });
  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
  });
}

renderBirthdayDetails();
renderPhotos();
renderVideos();
setupLetter();
setupSurprise();
setupMusicPlayer();
