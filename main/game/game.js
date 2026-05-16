let emojis = ['🍎','🍎','🐶','🐶','🚀','🚀','🎸','🎸','🌍','🌍','🎯','🎯','💡','💡','🔥','🔥']

let board = document.getElementById('board')
let movesDisplay = document.getElementById('moves')
let pairsDisplay = document.getElementById('pairs')
let winMessage = document.getElementById('win-message')
let winText = document.getElementById('win-text')
let restartBtn = document.getElementById('restart-btn')
let winRestart = document.getElementById('win-restart')

let flippedCards = []
let matchedPairs = 0
let moves = 0
let lockBoard = false

function shuffle(array) {
  let i = array.length
  while (i !== 0) {
    let rand = parseInt(Math.random() * i)
    i--
    let temp = array[i]
    array[i] = array[rand]
    array[rand] = temp
  }
  return array
}

function createBoard() {
  board.innerHTML = ''
  flippedCards = []
  matchedPairs = 0
  moves = 0
  lockBoard = false
  movesDisplay.textContent = 0
  pairsDisplay.textContent = '0 / 8'
  winMessage.classList.remove('show')

  let shuffled = shuffle([...emojis])

  shuffled.forEach(function(emoji) {
    let card = document.createElement('div')
    card.className = 'card'
    card.dataset.emoji = emoji
    card.innerHTML =
      '<div class="card-inner">' +
        '<div class="card-front">?</div>' +
        '<div class="card-back">' + emoji + '</div>' +
      '</div>'
    board.appendChild(card)
  })
}

board.addEventListener('click', function(e) {
  let card = e.target.closest('.card')

  if (!card) return
  if (lockBoard) return
  if (card.classList.contains('flipped')) return
  if (card.classList.contains('matched')) return

  card.classList.add('flipped')
  flippedCards.push(card)

  if (flippedCards.length === 2) {
    moves++
    movesDisplay.textContent = moves
    lockBoard = true

    if (flippedCards[0].dataset.emoji === flippedCards[1].dataset.emoji) {
      flippedCards[0].classList.add('matched')
      flippedCards[1].classList.add('matched')
      matchedPairs++
      pairsDisplay.textContent = matchedPairs + ' / 8'
      flippedCards = []
      lockBoard = false

      if (matchedPairs === 8) {
        winText.textContent = 'You finished in ' + moves + ' moves!'
        winMessage.classList.add('show')
      }

    } else {
      setTimeout(function() {
        flippedCards[0].classList.remove('flipped')
        flippedCards[1].classList.remove('flipped')
        flippedCards = []
        lockBoard = false
      }, 900)
    }
  }
})

board.addEventListener('mouseover', function(e) {
  let card = e.target.closest('.card')
  if (!card) return
  if (card.classList.contains('flipped')) return
  if (card.classList.contains('matched')) return
  card.style.transform = 'scale(1.05)'
})

board.addEventListener('mouseout', function(e) {
  let card = e.target.closest('.card')
  if (!card) return
  card.style.transform = 'scale(1)'
})

restartBtn.addEventListener('click', function() {
  createBoard()
})

winRestart.addEventListener('click', function() {
  createBoard()
})

createBoard()