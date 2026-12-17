const AffineCipher = () => {
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");

  const encode = (phrase, str) => {
    const { a, b } = phrase;
    const lettersReplaceList = [];
    const res = [];
    let key = str.replace(/[ !,.]/g, "");

    if (a % 2 === 0) {
      throw new Error("a and m must be coprime.");
    }

    for (let i in key) {
      const findIndex = letters.indexOf(key[i].toLowerCase());
      if (findIndex >= 0) {
        lettersReplaceList.push(letters[(a * findIndex + b) % 26]);
      } else lettersReplaceList.push(key[i]);
    }

    for (let i = 0; i < lettersReplaceList.length; i += 5) {
      res.push(lettersReplaceList.slice(i, i === 0 ? 5 : i + 5).join(""));
    }

    return res.join(" ");
  };

  const decode = (phrase, key) => {
    const { a, b } = key;
    const lettersListLength = 26;
    let res = "";
    let MMInum = 0;

    if (coprimeCheck(a)) {
      throw new Error("a and m must be coprime.");
    }

    for (let i = 1; i < lettersListLength; i++) {
      if ((a * i) % lettersListLength === 1) MMInum = i;
    }

    for (let i in phrase) {
      const findIndex = letters.indexOf(phrase[i]);
      const mines = findIndex - b;
      let Reduction = mines < 0 ? mines + lettersListLength : mines;

      if (Reduction < 0) Reduction += lettersListLength;

      if (findIndex >= 0)
        res += letters[(MMInum * Reduction) % lettersListLength];
      else if (!isNaN(+phrase[i])) res += phrase[i];
    }

    return res.replace(/ /g, "");
  };

  const coprimeCheck = (num) => {
    const Coprime26 = new Set([2, 13]);
    return Coprime26.has(num);
  };

  return (
    <div
      onClick={() =>
        console.log(decode("odpoz ub123 odpoz ub", { a: 13, b: 5 }))
      }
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
export default AffineCipher;
