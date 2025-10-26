// Variables to track time and interval
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;

// Get DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// Format time to always show 2 digits
function formatTime(time) {
  return time.toString().padStart(2, '0');
}

// Update the display with current time
function updateDisplay() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  // Calculate milliseconds, seconds, and minutes
  const milliseconds = Math.floor((elapsedTime % 1000) / 10);
  const seconds = Math.floor((elapsedTime / 1000) % 60);
  const minutes = Math.floor(elapsedTime / 1000 / 60);

  //     // Update the display
  display.textContent = `${formatTime(minutes)}:${formatTime(
    seconds
  )}:${formatTime(milliseconds)}`;
}

// Add event listeners to buttons
window.onload = function () {
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  // Start the stopwatch
  function start() {
    if (!isRunning) {
      startTime = Date.now() - elapsedTime;
      timerInterval = setInterval(updateDisplay, 10);
      isRunning = true;
    }
  }

  // Stop the stopwatch
  function stop() {
    if (isRunning) {
      clearInterval(timerInterval);
      isRunning = false;
    }
  }

  // Reset the stopwatch
  function reset() {
    stop();
    elapsedTime = 0;
    display.textContent = '00:00:00';
  }

  // Add event listeners to buttons
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);
  resetBtn.addEventListener('click', reset);
};
