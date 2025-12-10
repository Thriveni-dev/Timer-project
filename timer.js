let timerId = null;      // stores setInterval id
let remainingSeconds = 0;

// format seconds as MM:SS
function updateDisplay() {
  const minutes = Math.floor(remainingSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
  document.getElementById("display").innerText = `${minutes}:${seconds}`;
}

// start button
document.getElementById("startBtn").addEventListener("click", () => {
  if (timerId !== null) return; // already running

  const minutesInput = document.getElementById("minutesInput").value;
  if (remainingSeconds === 0) {
    remainingSeconds = Number(minutesInput) * 60;
  }

  updateDisplay();

  timerId = setInterval(() => {
    remainingSeconds--;

    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;
      remainingSeconds = 0;
      alert("Time's up! Take a break.");
    }

    updateDisplay();
  }, 1000);
});

// pause button
document.getElementById("pauseBtn").addEventListener("click", () => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
});

// reset button
document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  remainingSeconds = 0;
  updateDisplay();
});

// show 00:00 at start
updateDisplay();
