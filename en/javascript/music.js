let idleTimer;
const idleTime = 7500;
const dimScreen = document.getElementById("dimScreen");

dimScreen.style.transition = "opacity 0.8s ease";

function resetDim() {
  clearTimeout(idleTimer);

  dimScreen.style.opacity = "0";

  idleTimer = setTimeout(() => {
    dimScreen.style.opacity = "0.75";
  }, idleTime);
}

["mousemove", "mousedown", "keydown", "touchstart"].forEach((evt) => {
  document.addEventListener(evt, resetDim);
});

resetDim();

const pause = document.getElementById("pauseButton");
let isPaused = false;

document.getElementById("pauseButton").addEventListener("click", () => {
  if (!isPaused) {
    pause.src = "assets/resume_button.png";
    controlVideo("pauseVideo");
    isPaused = true;
  } else {
    pause.src = "assets/pause_button.png";
    controlVideo("playVideo");
    isPaused = false;
  }
});

function controlVideo(vidFunc) {
  var iframe = document.getElementsByTagName("iframe")[0].contentWindow;
  iframe.postMessage(
    '{"event":"command","func":"' + vidFunc + '","args":""}',
    "*"
  );
}
