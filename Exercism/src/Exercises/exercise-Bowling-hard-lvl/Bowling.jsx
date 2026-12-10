const Bowling = () => {
  class Test {
    constructor() {
      this.rollList = [];
      this.totallPoints = 0;
      this.endGame = false;
      this.arrLength = 0;
    }

    roll(point) {
      this.rollList.push(point);
      this.arrLength++;

      const lastPoint = this.rollList[this.rollList.length - 1];
      const secendLastPoint = this.rollList[this.rollList.length - 2];
      
      if (
        lastPoint > 10 ||
        (this.rollList[this.rollList.length - 3] === 10 &&
          (lastPoint === 10 || lastPoint !== 10) &&
          secendLastPoint !== 10 &&
          lastPoint + secendLastPoint > 10)
      ) {
        throw new Error("Pin count exceeds pins on the lane");
      }

      if (point < 0) {
        throw new Error("Negative roll is invalid");
      }

      if (
        this.rollList.length >= 22 ||
        (this.rollList.every((i) => i === 0) && this.rollList.length >= 21)
      ) {
        throw new Error("Cannot roll after game is over");
      }
    }

    solve(input) {
      const maxPin = 10;
      const StrikAndSpareList = [];
      const rollsList = Array.from(
        { length: Math.ceil(input.length / 2) },
        (_, i) => input.slice(i * 2, i * 2 + 2),
      );

      let isStrik = false;

      for (let i = 0; i < rollsList.length; i++) {
        const [fristNum, secendNum] = rollsList[i];
        const [nextFristNum, nextSecendNum] = rollsList[i + 1] ?? [0, 0];
        const testingIfHaveNextroll = rollsList[i + 2] === undefined;

        const Increase = fristNum + (secendNum ?? 0);

        if (
          Increase === maxPin &&
          fristNum !== maxPin &&
          secendNum !== maxPin &&
          !testingIfHaveNextroll
        ) {
          StrikAndSpareList.push(nextFristNum);
        }

        if (fristNum === maxPin && secendNum !== undefined) {
          const plus = secendNum + nextFristNum;
          if (!testingIfHaveNextroll) {
            isStrik = false;
            StrikAndSpareList.push(secendNum, nextFristNum);
          } else if (plus != 20) {
            isStrik = true;
            StrikAndSpareList.push(maxPin, secendNum, nextFristNum);
          }
        }

        if (secendNum === maxPin && nextFristNum !== undefined) {
          if (!testingIfHaveNextroll) {
            isStrik = false;
            StrikAndSpareList.push(nextFristNum, nextSecendNum);
          } else if (
            nextSecendNum + nextFristNum != 20 &&
            nextFristNum + nextSecendNum < maxPin
          ) {
            isStrik = true;
            StrikAndSpareList.push(maxPin, nextFristNum, nextSecendNum);
          }
        }

        if (!isStrik) this.totallPoints += Increase;
      }

      if (StrikAndSpareList.length > 0) {
        this.totallPoints += StrikAndSpareList.reduce((a, b) => a + b);
      }

      return this.totallPoints;
    }

    score() {
      const lastPoint = this.rollList[this.rollList.length - 1];
      const secendLastPoint = this.rollList[this.rollList.length - 2];
      if (this.rollList.length < 5) {
        throw new Error("Score cannot be taken until the end of the game");
      }

      if (this.rollList.every((i) => i === 10)) {
        return ((this.rollList.length / 2) * 3 + this.rollList.length) * 10;
      }

      if (
        (this.rollList.filter((i) => i !== 0).length < 3 &&
          (lastPoint === 10 || secendLastPoint === 10)) ||
        (this.rollList[this.rollList.length - 3] === 0 &&
          lastPoint + secendLastPoint === 10)
      ) {
        throw new Error("Score cannot be taken until the end of the game");
      }

      return this.solve(this.rollList);
    }
  }

  const show = new Test();
  const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 5];
  rolls.forEach((item) => show.roll(item));

  return (
    <div
      onClick={() => console.log(show.roll(6))}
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

export default Bowling;
