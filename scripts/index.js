const CLICK_ID = "img";
const AUDIO_ID = "audio";

document.addEventListener("DOMContentLoaded", () => {
  const clickElements = document.getElementsByTagName(CLICK_ID);
  const audioElement = document.getElementById(AUDIO_ID);

  const playAudio = () => {
    audioElement.play();
  };

  for (const element of clickElements) {
    element.addEventListener("click", playAudio);
  }
});
