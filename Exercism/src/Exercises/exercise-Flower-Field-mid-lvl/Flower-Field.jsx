const FlowerField = () => {
  const annotate = (input) => {
    const array = [...input];
    const dirction = [
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [1, 2],
      [2, 0],
      [2, 1],
      [2, 2],
    ];

    for (let i = 0; i < array.length; i++) {
      for (let c = 0; c < array[i].length; c++) {
        if (array[i][c] === " ") {
          let counterStare = 0;
          let moveSlice = array.length === 1 ? dirction.slice(0, 2) : dirction;

          for (let d in moveSlice) {
            const [fristNum, secendNum] = dirction[d];

            const row = fristNum === 0 ? i : fristNum === 1 ? i + 1 : i - 1;
            const Column =
              secendNum === 0 ? c : secendNum === 1 ? c + 1 : c - 1;

            if (array[row][Column] === "*" && array.length === 1) {
              counterStare++;
              console.log(Column);
            }

            if (
              row > -1 &&
              Column > -1 &&
              row < array.length &&
              Column < array.length &&
              array.length > 1 &&
              array[row][Column] === "*"
            ) {
              counterStare++;
            }
          }
          if (counterStare > 0) {
            const splitedArray = array[i].split("");
            splitedArray[c] = counterStare;
            array[i] = splitedArray.join("");
          }
        }
      }
    }

    return array;
  };
  const input = ["*   *"];
  return (
    <div
      onClick={() => console.log(annotate(input))}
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

export default FlowerField;

//   let counter = 0;

//       const moveTop = i === 0 ? i : i - 1;
//       const moveBottom = i + 1 === input.length ? i : i + 1;

//       if (input[i][c + 1] === "*") counter++;
//       if (input[i][c - 1] === "*") counter++;
//       if (input[moveTop][c] === "*" && i !== 0) counter++;
//       if (input[moveTop][c + 1] === "*" && i !== 0) counter++;
//       if (input[moveTop][c - 1] === "*" && i !== 0) counter++;
//       if (input[moveBottom][c] === "*" && i + 1 < array.length) counter++;
//       if (input[moveBottom][c + 1] === "*" && i + 1 < array.length)
//         counter++;
//       if (input[moveBottom][c - 1] === "*" && i + 1 < array.length)
//         counter++;

//       if (counter > 0) {
//         const splitedArray = array[i].split("");
//         splitedArray[c] = counter;
//         array[i] = splitedArray.join("");
//       }
