const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const tileSize = 40;

const level = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,1,0,1,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,1,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,0,1],
  [1,0,1,0,0,0,0,0,1,0,1,1,0,1],
  [1,0,0,0,1,1,0,0,1,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

let score = 0;

const player = {
  x: 1,
  y: 1
};

const ghost = {
  x: 12,
  y: 6,
  timer: 0
};

const pacmanGif = new Image();
pacmanGif.src = "assets/pacman.gif";

const ghostImg = new Image();
ghostImg.src = "assets/ghost.png";

function drawMap() {
  for (let y = 0; y < level.length; y++) {
    for (let x = 0; x < level[y].length; x++) {

      if (level[y][x] === 1) {
        ctx.fillStyle = "#0033cc";
        ctx.fillRect(
          x * tileSize,
          y * tileSize,
          tileSize,
          tileSize
        );
      }

      if (level[y][x] === 0) {
        ctx.fillStyle = "#ffd700";
        ctx.beginPath();
        ctx.arc(
          x * tileSize + tileSize / 2,
          y * tileSize + tileSize / 2,
          4,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }
}

function drawPlayer() {
  ctx.drawImage(
    pacmanGif,
    player.x * tileSize,
    player.y * tileSize,
    tileSize,
    tileSize
  );
}

function drawGhost() {
  ctx.drawImage(
    ghostImg,
    ghost.x * tileSize,
    ghost.y * tileSize,
    tileSize,
    tileSize
  );
}

function movePlayer(dx, dy) {
  const newX = player.x + dx;
  const newY = player.y + dy;

  if (level[newY][newX] === 1) return;

  player.x = newX;
  player.y = newY;

  if (level[newY][newX] === 0) {
    level[newY][newX] = 2;
    score += 10;
    document.getElementById("score").textContent = score;

    checkWin();
  }

  if (player.x === ghost.x && player.y === ghost.y) {
    alert("Game Over");
    location.reload();
  }
}

function moveGhost() {
  ghost.timer++;

  if (ghost.timer < 20) return;

  ghost.timer = 0;

  const directions = [
    [0, -1],
    [0, 1],
    [-1, 0],
    [1, 0]
  ];

  const valid = directions.filter(([dx, dy]) => {
    return level[ghost.y + dy][ghost.x + dx] !== 1;
  });

  const move = valid[Math.floor(Math.random() * valid.length)];

  ghost.x += move[0];
  ghost.y += move[1];

  if (player.x === ghost.x && player.y === ghost.y) {
    alert("Game Over");
    location.reload();
  }
}

function checkWin() {
  const remaining = level.flat().includes(0);

  if (!remaining) {
    document
      .getElementById("winModal")
      .classList.remove("hidden");
  }
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      movePlayer(0, -1);
      break;
    case "ArrowDown":
      movePlayer(0, 1);
      break;
    case "ArrowLeft":
      movePlayer(-1, 0);
      break;
    case "ArrowRight":
      movePlayer(1, 0);
      break;
  }
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawMap();
  moveGhost();
  drawGhost();
  drawPlayer();

  requestAnimationFrame(gameLoop);
}

gameLoop();