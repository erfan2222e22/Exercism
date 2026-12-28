const QueenAttack = () => {
  class Queenattack {
    constructor({
      black: [blackRow, blackColumn] = [],
      white: [whiteRow, whiteColumn] = [],
    } = {}) {
      const dirctionsList = {
        whiteRow: whiteRow,
        whiteColumn: whiteColumn,
        blackRow: blackRow,
        blackColumn: blackColumn,
      };
      this.dirctionsList = dirctionsList;

      this.testLocaiton();
    }

    testLocaiton() {
      const { whiteRow, whiteColumn, blackRow, blackColumn } =
        this.dirctionsList;

      const locationList = [whiteRow, whiteColumn, blackRow, blackColumn];

      if (locationList.find((i) => i > 7 || i < 0)) {
        throw new Error("Queen must be placed on the board");
      } else if (
        whiteRow &&
        whiteRow === blackRow &&
        whiteColumn === blackColumn
      ) {
        throw new Error("Queens cannot share the same space");
      }
    }

    toString() {
      const board = [
        "_ _ _ B _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ _ _ _ _ _",
        "_ _ _ W _ _ _ _",
      ];

      const lastIndex = board.length - 1;
      const emptyRow = "_ _ _ _ _ _ _ _";
      const { whiteRow, whiteColumn, blackRow, blackColumn } =
        this.dirctionsList;

      if (whiteRow == undefined) return board.join("\n");

      if (whiteRow != undefined) {
        const newWlocation = board[whiteRow].split("");
        newWlocation[whiteColumn * 2] = "W";
        board[whiteRow] = newWlocation.join("");

        if (board[lastIndex].includes("B"))
          board[lastIndex] = board[lastIndex].replace(/W/g, "_");
        else board[lastIndex] = emptyRow;
      }

      if (blackRow != undefined) {
        const newBlocation = board[blackRow].split("");
        newBlocation[blackColumn * 2] = "B";
        board[blackRow] = newBlocation.join("");

        if (board[0].includes("W")) board[0] = board[0].replace(/B/g, "_");
        else board[0] = emptyRow;
      }

      return board.join("\n");
    }

    get canAttack() {
      const { whiteRow, whiteColumn, blackRow, blackColumn } =
        this.dirctionsList;

      return (
        whiteRow === blackRow ||
        whiteColumn === blackColumn ||
        Math.abs(whiteRow - blackRow) === Math.abs(whiteColumn - blackColumn)
      );
    }
  }
  const show = new Queenattack({ white: [2, 4], black: [1, 4] });

  return (
    <div
      onClick={() => console.log(show.canAttack)}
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

export default QueenAttack;
