const $ = document;

let musics = [
  {
    id: 1,
    name: "معین زد",
    title: "مشق امشب",
    cover: "./img/zed.jpg",
    src: "./music/Moein Z - Mashghe Emshab (320).mp3",
  },
  {
    id: 2,
    name: "عرفان طهماسبی",
    title: "الهی",
    cover: "./img/elahi.jpg",
    src: "./music/Erfan Tahmasbi - Delgir (320).mp3",
  },
  {
    id: 3,
    name: "علیرضا طلیسچی",
    title: "هوار هوار",
    cover: "./img/talischi.jpg",
    src: "./music/Alireza Talischi - Havar Havar (320).mp3",
  },
  {
    id: 4,
    name: "امیر رادان",
    title: "فکر کن هر روز تولدته",
    cover: "./img/birthday.jpg",
    src: "./music/Fekr Kon Har Rooz Tavalodete (320).mp3",
  },
];

let nextBtn = $.getElementById("btnNext");
let preBtn = $.getElementById("btnPre");
let playBtn = $.getElementById("btnPlay_Pause");
let signerName = $.getElementById("signerName");
let musicTitle = $.getElementById("musicTitle");
let singerPic = $.getElementById("singerPic");
let timer_line = $.getElementsByClassName("timer-line");
let currentTimer = $.getElementsByClassName("currentTimer");
let timerCounter = $.getElementsByClassName("timerCounter");
let audio = $.querySelector("audio");
let isPlaying = false;
let musicIndex = 0;

// console.log(audio.event);
// console.log(musicIndex);

// set audio src for play music
function audioValues(currentIndex) {
  audio.setAttribute("src", musics[currentIndex].src);
}
function nextMusic() {
  musicIndex++;
  if (musicIndex > musics.length - 1) {
    musicIndex = 0;
  }
  setMusic(musicIndex);
  // console.log(musicIndex);
}
function preMusic() {
  musicIndex--;
  if (musicIndex < 0) {
    musicIndex = musics.length - 1;
  }
  setMusic(musicIndex);
  // console.log(musicIndex);
}
// for first run
(function defaultMusic() {
  // playBtn.children[0].setAttribute("src", "./img/play-btn.svg");
  audio.setAttribute("src", musics[0].src);
  singerPic.setAttribute("src", musics[0].cover);
  singerPic.setAttribute("alt", musics[0].name);
  signerName.innerHTML = musics[0].name;
  musicTitle.innerHTML = musics[0].title;
  audio.currentTime = 0;
})();
// set musics with pre/next btn
function setMusic(currentIndex) {
  isPlaying = false;
  audioValues(currentIndex);
  // playBtn.children[currentIndex].setAttribute("src", "./img/play-btn.svg");
  playBtn.children[0].setAttribute("src", "./img/play-btn.svg");
  singerPic.setAttribute("src", musics[currentIndex].cover);
  singerPic.setAttribute("alt", musics[currentIndex].name);
  signerName.innerHTML = musics[currentIndex].name;
  musicTitle.innerHTML = musics[currentIndex].title;
  audio.currentTime = 0;
  currentTimer[0].innerHTML = "00:00";
  getMusicTime(audio.currentTime, currentTimer[0]);
}

//
function updateTimerLine() {
  const percent = (audio.currentTime / audio.duration) * 100;
  timer_line[0].style.width = percent + "%";
}

// play music by clicking to playButton
function playMucis() {
  if (isPlaying) {
    isPlaying = false;
    audio.pause();
    playBtn.children[0].setAttribute("src", "./img/play-btn.svg");
  } else {
    isPlaying = true;
    audio.play();
    playBtn.children[0].setAttribute("src", "./img/pause-btn.svg");

    setInterval(() => {
      getMusicTime(audio.currentTime, currentTimer[0]);
      updateTimerLine();

      if (audio.ended) {
        setMusic(musicIndex);
      }
    }, 1000);
  }
}

// music time for current and total(duration)
function getMusicTime(timer, setTo) {
  if (timer && !isNaN(timer)) {
    const minutes = Math.floor(timer / 60);
    const second = Math.floor(timer % 60);

    let timeFormat = `${minutes < 10 ? "0" + minutes : minutes}:${
      second < 10 ? "0" + second : second
    }`;
    setTo.innerHTML = timeFormat;
  }
}

document
  .querySelector(".timer-linePart")
  .addEventListener("click", function (e) {
    const totalWidth = this.clientWidth; // عرض کلی بخش خط زمان
    const offsetX = e.clientX - this.getBoundingClientRect().left; // موقعیت کلیک نسبت به عنصر
    const percent = offsetX / totalWidth; // درصد
    audio.currentTime = percent * audio.duration; // به زمان جدید منتقل شوید
  });

audio.addEventListener("loadedmetadata", () => {
  getMusicTime(audio.duration, timerCounter[0]);
});
playBtn.addEventListener("click", playMucis);
nextBtn.addEventListener("click", nextMusic);
preBtn.addEventListener("click", preMusic);
