const CryptoSquare = () => {
  class Crypto {
    constructor(str) {
      this.str = str;
    }

    get ciphertext() {
      const replaceStr = this.str.replace(/[ %!,@.-]/g, "").toLowerCase();
      const array = [];
      let Column = 0;
      let row = 0;
      let res = "";

      if (replaceStr.length <= 1) {
        return replaceStr;
      }

      for (let i = 2; i <= 10; i++) {
        for (let c = 0; c <= 10; c++) {
          const multiply = i * c;
          const length = replaceStr.length;

          if (
            (multiply === length ||
              multiply === length + 1 ||
              multiply === length + 2) &&
            (i === c || i - 1 === c || c + 1 === i)
          ) {
            Column = i;
            row = c;
          }
        }
      }

      for (let i = 0; i <= replaceStr.length; i += Column) {
        if (array.length < row)
          array.push(replaceStr.slice(i, i === 0 ? Column : i + Column));
      }

      for (let i = 0; i < Column; i++) {
        for (let c = 0; c < row; c++) {
          res += array[c][i] ?? "";
          if (c + 1 === row) res += " ";
        }
      }

      return this.str[this.str.length - 1] === "!" ? res.slice(0, -1) : res;
    }
  }
  const str =
    "If man was meant to stay on the ground, god would have given us roots.";
  const show = new Crypto(str);

  return (
    <div
      onClick={() => console.log(show.ciphertext)}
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

export default CryptoSquare;
