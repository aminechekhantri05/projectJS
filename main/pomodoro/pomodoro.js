let timerDisplay = document.getElementById('timer-display')
let startBtn = document.getElementById('start-btn')
let resetBtn = document.getElementById('reset-btn')
let btnStudy = document.getElementById('btn-study')
let btnBreak = document.getElementById('btn-break')
let sessionCount = document.getElementById('session-count')

let interval = null
let isRunning = false
let timeLeft = 25 * 60
let isStudyMode = true
let sessions = Number(localStorage.getItem('sessions')) || 0

sessionCount.textContent = sessions

function updateDisplay() {
  let minutes = parseInt(timeLeft / 60)
  let seconds = timeLeft % 60
  timerDisplay.textContent = 
    (minutes < 10 ? '0' + minutes : minutes) + ':' + 
    (seconds < 10 ? '0' + seconds : seconds)
}

function startTimer() {
  interval = setInterval(function() {
    timeLeft--
    updateDisplay()
    if (timeLeft === 0) {
      clearInterval(interval)
      isRunning = false
      startBtn.textContent = '▶ Start'
      if (isStudyMode) {
        sessions++
        localStorage.setItem('sessions', sessions)
        sessionCount.textContent = sessions
        alert('Study session done! Time for a break 🎉')
        switchMode(false)
      } else {
        alert('Break over! Back to study 💪')
        switchMode(true)
      }
    }
  }, 1000)
}

function switchMode(studyMode) {
  isStudyMode = studyMode
  timeLeft = isStudyMode ? 25 * 60 : 5 * 60
  updateDisplay()
  if (isStudyMode) {
    btnStudy.classList.add('active')
    btnBreak.classList.remove('active')
  } else {
    btnBreak.classList.add('active')
    btnStudy.classList.remove('active')
  }
}

startBtn.addEventListener('click', function() {
  if (isRunning) {
    clearInterval(interval)
    isRunning = false
    startBtn.textContent = '▶ Start'
  } else {
    startTimer()
    isRunning = true
    startBtn.textContent = '⏸ Pause'
  }
})

resetBtn.addEventListener('click', function() {
  clearInterval(interval)
  isRunning = false
  startBtn.textContent = '▶ Start'
  timeLeft = isStudyMode ? 25 * 60 : 5 * 60
  updateDisplay()
})

btnStudy.addEventListener('click', function() {
  clearInterval(interval)
  isRunning = false
  startBtn.textContent = '▶ Start'
  switchMode(true)
})

btnBreak.addEventListener('click', function() {
  clearInterval(interval)
  isRunning = false
  startBtn.textContent = '▶ Start'
  switchMode(false)
})

updateDisplay()