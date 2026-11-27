
const map = [
  "#########",
  "#S#.....#",
  "#.#.###.#",
  "#...#...#",
  "###.#.#.#",
  "#...#.#.#",
  "#.###.#.#",
  "#......G#",
  "#########"
];

const maze = document.getElementById("maze");
const stepsText = document.getElementById("steps");
const statusText = document.getElementById("status");

let player = { x: 1, y: 1 };
let steps = 0;
let cleared = false;

function drawMaze() {
  maze.innerHTML = "";

  map.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      const div = document.createElement("div");
      div.classList.add("cell");

      if (cell === "#") {
        div.classList.add("wall");
      } else {
        div.classList.add("path");
      }

      if (cell === "G") {
        div.classList.add("goal");
        div.textContent = "🏆";
      }

      if (player.x === x && player.y === y) {
        div.classList.add("player");
        div.textContent = "🟢";
      }

      maze.appendChild(div);
    });
  });

  stepsText.textContent = steps;
}

function move(dx, dy) {
  if (cleared) return;

  const nx = player.x + dx;
  const ny = player.y + dy;

  if (
    ny < 0 ||
    ny >= map.length ||
    nx < 0 ||
    nx >= map[ny].length ||
    map[ny][nx] === "#"
  ) {
    return;
  }

  player.x = nx;
  player.y = ny;
  steps++;

  if (map[ny][nx] === "G") {
    cleared = true;
    statusText.textContent = "YOU WIN!";
    statusText.style.color = "#7dff9b";
  }

  drawMaze();
}

document.addEventListener("keydown", (e) => {
  const directions = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0]
  };

  if (directions[e.key]) {
    e.preventDefault();
    const [dx, dy] = directions[e.key];
    move(dx, dy);
  }
});

document.querySelectorAll("[data-dir]").forEach(button => {
  button.addEventListener("click", () => {
    const directions = {
      up: [0, -1],
      down: [0, 1],
      left: [-1, 0],
      right: [1, 0]
    };

    const [dx, dy] = directions[button.dataset.dir];
    move(dx, dy);
  });
});

document.getElementById("reset").addEventListener("click", () => {
  player = { x: 1, y: 1 };
  steps = 0;
  cleared = false;
  statusText.textContent = "FIND THE EXIT!";
  statusText.style.color = "#ffe66d";
  drawMaze();
});

drawMaze();
