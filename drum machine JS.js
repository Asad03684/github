const pads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");
const power = document.getElementById("power");
const volume = document.getElementById("volume");

  pads.forEach(pad => {
  pad.addEventListener("click", () => {
    const audio = pad.querySelector("audio");
    playSound(audio, pad.dataset.sound);
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio) {
    const pad = audio.parentElement;
    playSound(audio, pad.dataset.sound);
  }
});

function playSound(audio, name) {
  if (!power.checked) return;

  audio.currentTime = 0;
  audio.volume = volume.value;
  audio.play();

  display.innerText = `Playing: ${name}`;
}

// Volume display
volume.addEventListener("input", () => {
  display.innerText = `Volume: ${Math.round(volume.value * 100)}`;
});