const Connect = () => {

  class Board {
    constructor(borad) {
      this.borad = borad;
    }

    dfs(map, row, col, player, visited) {
      const board = map.map((item) => item.replace(/ /g, ""));
      const rows = board.length;
      const cols = board[0].length;

      if (row < 0 || col < 0 || row >= rows || col >= cols) return false;
      if (board[row][col] !== player) return false;
      if (visited.has(`${row},${col}`)) return false;

      visited.add(`${row},${col}`);

      if (player === "O" && row === rows - 1) {
        return true;
      }

      if (player === "X" && col === cols - 1) {
        return true;
      }

      const directions = [
        [-1, 0],
        [-1, 1],
        [0, -1],
        [0, 1],
        [1, -1],
        [1, 0],
      ];

      for (const [dr, dc] of directions) {
        if (this.dfs(board, row + dr, col + dc, player, visited)) {
          return true;
        }
      }

      return false;
    }

    check(borad, player) {
      const rows = borad.length;
      const cols = borad[0].length;

      const visited = new Set();

      if (player === "O") {
        for (let col = 0; col < cols; col++) {
          if (this.dfs(borad, 0, col, player, visited)) {
            return true;
          }
        }
      }

      if (player === "X") {
        for (let row = 0; row < rows; row++) {
          if (this.dfs(borad, row, 0, player, visited)) {
            return true;
          }
        }
      }

      return false;
    }

    winer() {
      if (this.check(this.borad, "O")) {
        return "O";
      }
      if (this.check(this.borad, "X")) {
        return "X";
      }
      return "";
    }
  }
  const board = [
    ". O . .",
    " O X X X",
    "  O X O .",
    "   X X O X",
    "    . O X .",
  ];
  const show = new Board(board);

  return (
    <div
      onClick={() => console.log(show.winer())}
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "#0d0d0d",
        color: "#fff",
        fontSize: "2rem",
        borderRadius: "1rem",
      }}
    >
      test me
    </div>
  );
};

export default Connect;
