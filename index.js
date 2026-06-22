const board = document.querySelector(".board");
const blockHeight = 50;
const blockWidth = 50;
const blocks = [];
let snake = [{ x: 1, y: 3 }];
const startButton = document.querySelector(".btn-start");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
let highScore = localStorage.getItem("highScore") || 0;
highScore.innterText = highScore;
let score = 0;
let time = `00-00`;
const modal = document.querySelector(".modal");
let direction = "down";
let intervalId = null;
let timerIntervalId = null;
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let food = [
  { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) },
];

// create board
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

// render
function render() {
  let head = null;
  blocks[`${food[0].x}-${food[0].y}`].classList.add("food");
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";

    return;
  }
  // eat food
  if (head.x == food[0].x && head.y == food[0].y) {
    blocks[`${food[0].x}-${food[0].y}`].classList.remove("food");
    food = [
      {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
      },
    ];
    blocks[`${food[0].x}-${food[0].y}`].classList.add("food");
    snake.unshift(head);
    score++;
    scoreElement.innerText = score;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
      highScoreElement.innerText = highScore;
    }
  }
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

// start game:
startButton.addEventListener("click", () => {
  modal.style.display = "none";
  intervalId = setInterval(() => {
    render();
  }, 300);
  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);
    if (sec > 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}-${sec}`;
    timeElement.innerText = time;
  }, 1000);
});
// restart game:
restartButton.addEventListener("click", reStartGame);
function reStartGame() {
  blocks[`${food[0].x}-${food[0].y}`].classList.remove("food");
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  direction = "down";
  modal.style.display = "none";
  snake = [{ x: 1, y: 3 }];
  food = [
    {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    },
  ];
  intervalId = setInterval(() => {
    render();
  }, 300);
  score = 0;
  time = `00-00`;
  scoreElement.innerText = score;
  timeElement.innerText = time;
  highScoreElement.innerText = highScore;
}
addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    direction = "left";
  }
  if (event.key === "ArrowRight") {
    direction = "right";
  }
  if (event.key === "ArrowUp") {
    direction = "up";
  }
  if (event.key === "ArrowDown") {
    direction = "down";
  }
});
