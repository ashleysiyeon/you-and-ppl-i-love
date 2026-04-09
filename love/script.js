const memories = {
  m1: {
    img: "images/memory1.png",
    audio: "audio/audio1.mp3"
  },
  m2: {
    img: "images/memory2.png",
    audio: "audio/audio2.mp3"
  },
  m3: {
    img: "images/memory3.png",
    audio: "audio/audio3.mp3"
  },
  m4: {
    img: "images/memory4.png",
    audio: "audio/audio4.mp3"
  },
  m5: {
    img: "images/memory5.png",
    audio: "audio/audio5.mp3"
  }
};

function openMemory(id) {
  const overlay = document.getElementById("overlay");
  const img = document.getElementById("overlay-img");
  const audio = document.getElementById("overlay-audio");

  const memory = memories[id];

  img.src = memory.img;
  audio.src = memory.audio;

  overlay.style.display = "flex";

  audio.volume = 0;
  audio.play();

  // smooth fade in
  let fade = setInterval(() => {
    if (audio.volume < 0.4) {
      audio.volume += 0.02;
    } else {
      clearInterval(fade);
    }
  }, 100);
}

function closeMemory() {
  const overlay = document.getElementById("overlay");
  const audio = document.getElementById("overlay-audio");

  overlay.style.display = "none";
  audio.pause();
  audio.currentTime = 0;
}