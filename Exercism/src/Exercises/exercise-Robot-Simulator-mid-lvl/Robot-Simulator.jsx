const RobotSimulator = () => {
  class InvalidInputError extends Error {
    constructor(message) {
      super();
      this.message = message || "Invalid Input";
    }
  }

  class Robot {
    constructor() {
      this.defaultDirction = "north";
      this.x = 0;
      this.y = 0;
    }

    get bearing() {
      return this.defaultDirction;
    }

    get coordinates() {
      return [this.x, this.y];
    }

    place({ x, y, direction }) {
      const dirctions = ["north", "east", "south", "west"];

      if (!dirctions.includes(direction)) {
        throw new InvalidInputError();
      }

      this.defaultDirction = direction;
      this.x = x;
      this.y = y;
    }

    evaluate(instructions) {
      if (instructions.length === 1) {
        let dirctions = ["north", "east", "south", "west"];

        if (instructions === "L") {
          ((dirctions[1] = "west"), (dirctions[3] = "east"));
        } else if (instructions === "A") return this.advanceMove();

        const indexOf = dirctions.indexOf(this.defaultDirction) + 1;
        this.defaultDirction =
          dirctions[
            indexOf >= dirctions.length ? indexOf - dirctions.length : indexOf
          ];

        return this.defaultDirction;
      } else {
        for (let i in instructions) {
          this.evaluate(instructions[i]);
        }
      }
    }

    advanceMove() {
      const dir = this.defaultDirction;
      switch (dir) {
        case "north":
          this.y += 1;
          break;
        case "south":
          this.y -= 1;
          break;
        case "east":
          this.x += 1;
          break;
        case "west":
          this.x -= 1;
          break;
      }
    }
  }

  const show = new Robot();

  return (
    <div
      onClick={() => console.log(show.defaultDirction)}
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
export default RobotSimulator;
