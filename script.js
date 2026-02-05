// ==================== Game State ====================
let currentPlayer = "X";
const NUMBER_OF_ROWS = 3;
const TOTAL_TURNS = NUMBER_OF_ROWS ** 2;
let turnsCounter = 0;
let gameActive = true;

// Score tracking
let scores = {
  X: 0,
  O: 0,
  draws: 0
};

// ==================== DOM Elements ====================
const resetButton = document.querySelector("#reset");
const newGameButton = document.querySelector("#newGame");
const currentPlayerDisplay = document.querySelector("#currentPlayerDisplay");
const modal = document.querySelector("#gameModal");
const modalIcon = document.querySelector("#modalIcon");
const modalTitle = document.querySelector("#modalTitle");
const modalMessage = document.querySelector("#modalMessage");
const modalPlayAgain = document.querySelector("#modalPlayAgain");
const modalClose = document.querySelector("#modalClose");
const confettiCanvas = document.querySelector("#confetti");

// ==================== Board Management ====================
const createBoardArray = () => {
  return Array.from({ length: NUMBER_OF_ROWS }, () => 
    Array.from({ length: NUMBER_OF_ROWS }, () => "_")
  );
};

let board = createBoardArray();

// ==================== Utility Functions ====================
const getCellPlacement = (index, numberOfRows) => {
  const row = Math.floor(index / numberOfRows);
  const col = index % numberOfRows;
  return [row, col];
};

const updateCurrentPlayerDisplay = () => {
  currentPlayerDisplay.textContent = currentPlayer;
  currentPlayerDisplay.setAttribute('data-player', currentPlayer);
};

const updateScore = (winner) => {
  if (winner === 'draw') {
    scores.draws++;
    document.querySelector('#scoreDraw').textContent = scores.draws;
    animateScoreIncrement('#scoreDraw');
  } else {
    scores[winner]++;
    const scoreElement = winner === 'X' ? '#scoreX' : '#scoreO';
    document.querySelector(scoreElement).textContent = scores[winner];
    animateScoreIncrement(scoreElement);
  }
};

const animateScoreIncrement = (selector) => {
  const element = document.querySelector(selector);
  element.classList.add('increment');
  setTimeout(() => element.classList.remove('increment'), 400);
};

// ==================== Win Detection ====================
const checkRows = (player) => {
  for (let row = 0; row < NUMBER_OF_ROWS; row++) {
    if (board[row].every(cell => cell === player)) {
      return { win: true, cells: Array.from({ length: NUMBER_OF_ROWS }, (_, i) => row * NUMBER_OF_ROWS + i) };
    }
  }
  return { win: false };
};

const checkColumns = (player) => {
  for (let col = 0; col < NUMBER_OF_ROWS; col++) {
    if (board.every(row => row[col] === player)) {
      return { win: true, cells: Array.from({ length: NUMBER_OF_ROWS }, (_, i) => i * NUMBER_OF_ROWS + col) };
    }
  }
  return { win: false };
};

const checkDiagonal = (player) => {
  if (board.every((row, i) => row[i] === player)) {
    return { win: true, cells: Array.from({ length: NUMBER_OF_ROWS }, (_, i) => i * NUMBER_OF_ROWS + i) };
  }
  return { win: false };
};

const checkReverseDiagonal = (player) => {
  if (board.every((row, i) => row[NUMBER_OF_ROWS - i - 1] === player)) {
    return { win: true, cells: Array.from({ length: NUMBER_OF_ROWS }, (_, i) => i * NUMBER_OF_ROWS + (NUMBER_OF_ROWS - i - 1)) };
  }
  return { win: false };
};

const checkWin = (player) => {
  const checks = [
    checkRows(player),
    checkColumns(player),
    checkDiagonal(player),
    checkReverseDiagonal(player)
  ];
  
  const winResult = checks.find(result => result.win);
  return winResult || { win: false };
};

// ==================== Animation Functions ====================
const highlightWinningCells = (winningCells) => {
  const boardElement = document.querySelector('.board');
  boardElement.classList.add('winning');
  
  winningCells.forEach((index, i) => {
    setTimeout(() => {
      const cell = boardElement.children[index];
      cell.classList.add('cell--winning');
    }, i * 100);
  });
};

const createConfetti = () => {
  const ctx = confettiCanvas.getContext('2d');
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  
  const confettiPieces = [];
  const colors = ['#22d3ee', '#fb923c', '#8b5cf6', '#22c55e', '#eab308'];
  
  // Create confetti pieces
  for (let i = 0; i < 150; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20,
      r: Math.random() * 4 + 2,
      d: Math.random() * 150 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltAngleIncrement: Math.random() * 0.07 + 0.05
    });
  }
  
  let animationFrame;
  
  const draw = () => {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    confettiPieces.forEach((piece, index) => {
      ctx.beginPath();
      ctx.lineWidth = piece.r / 2;
      ctx.strokeStyle = piece.color;
      ctx.moveTo(piece.x + piece.tilt + piece.r, piece.y);
      ctx.lineTo(piece.x + piece.tilt, piece.y + piece.tilt + piece.r);
      ctx.stroke();
      
      // Update position
      piece.tiltAngle += piece.tiltAngleIncrement;
      piece.y += (Math.cos(piece.d) + 3 + piece.r / 2) / 2;
      piece.tilt = Math.sin(piece.tiltAngle - index / 3) * 15;
      
      // Remove if off screen
      if (piece.y > confettiCanvas.height) {
        confettiPieces.splice(index, 1);
      }
    });
    
    if (confettiPieces.length > 0) {
      animationFrame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(animationFrame);
    }
  };
  
  draw();
};

// ==================== Modal Functions ====================
const showModal = (type, winner = null) => {
  modal.classList.add('active');
  
  if (type === 'win') {
    modalIcon.textContent = winner;
    modalIcon.style.color = winner === 'X' ? 'var(--color-x)' : 'var(--color-o)';
    modalTitle.textContent = '🎉 مبروك!';
    modalMessage.textContent = `اللاعب ${winner} فاز باللعبة!`;
    createConfetti();
  } else if (type === 'draw') {
    modalIcon.textContent = '🤝';
    modalIcon.style.color = 'var(--color-draw)';
    modalTitle.textContent = 'تعادل!';
    modalMessage.textContent = 'اللعبة انتهت بالتعادل';
  }
};

const hideModal = () => {
  modal.classList.remove('active');
};

// ==================== Game Events ====================
const runWinEvent = (player, winningCells) => {
  gameActive = false;
  highlightWinningCells(winningCells);
  updateScore(player);
  
  setTimeout(() => {
    showModal('win', player);
  }, 800);
};

const runDrawEvent = () => {
  gameActive = false;
  updateScore('draw');
  
  setTimeout(() => {
    showModal('draw');
  }, 500);
};

const drawMarkInCell = (cell, player) => {
  const valueSpan = cell.querySelector('.value');
  valueSpan.textContent = player;
  cell.classList.add(`cell--${player}`, 'cell--filled');
};

const cellClickHandler = (event, index) => {
  if (!gameActive) return;
  
  const cell = event.target.closest('.cell');
  if (!cell) return;
  
  const [row, col] = getCellPlacement(index, NUMBER_OF_ROWS);
  
  if (board[row][col] === "_") {
    turnsCounter++;
    board[row][col] = currentPlayer;
    drawMarkInCell(cell, currentPlayer);
    
    const winResult = checkWin(currentPlayer);
    
    if (winResult.win) {
      runWinEvent(currentPlayer, winResult.cells);
    } else {
      if (turnsCounter === TOTAL_TURNS) {
        runDrawEvent();
      } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateCurrentPlayerDisplay();
      }
    }
  }
};

// ==================== Board Creation ====================
const createBoard = () => {
  const container = document.querySelector(".board-container");
  const boardElement = document.createElement("div");
  boardElement.classList.add("board");
  
  for (let i = 0; i < TOTAL_TURNS; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.setAttribute("role", "button");
    cell.setAttribute("tabindex", i + 1);
    cell.setAttribute("aria-label", `خلية ${i + 1}`);
    
    const valueSpan = document.createElement("span");
    valueSpan.classList.add("value");
    cell.appendChild(valueSpan);
    
    cell.onclick = (event) => cellClickHandler(event, i);
    cell.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        cellClickHandler(event, i);
      }
    };
    
    boardElement.appendChild(cell);
  }
  
  document.documentElement.style.setProperty("--grid-rows", NUMBER_OF_ROWS);
  container.appendChild(boardElement);
};

const resetBoard = () => {
  const existingBoard = document.querySelector(".board");
  if (existingBoard) {
    existingBoard.remove();
  }
  
  createBoard();
  currentPlayer = "X";
  turnsCounter = 0;
  gameActive = true;
  board = createBoardArray();
  updateCurrentPlayerDisplay();
  hideModal();
};

const newGame = () => {
  scores = { X: 0, O: 0, draws: 0 };
  document.querySelector('#scoreX').textContent = '0';
  document.querySelector('#scoreO').textContent = '0';
  document.querySelector('#scoreDraw').textContent = '0';
  resetBoard();
};

// ==================== Event Listeners ====================
resetButton.addEventListener('click', resetBoard);
newGameButton.addEventListener('click', newGame);
modalPlayAgain.addEventListener('click', resetBoard);
modalClose.addEventListener('click', hideModal);

// Close modal on backdrop click
modal.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    hideModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    hideModal();
  }
});

// Handle window resize for confetti canvas
window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

// ==================== Initialize Game ====================
createBoard();
updateCurrentPlayerDisplay();
