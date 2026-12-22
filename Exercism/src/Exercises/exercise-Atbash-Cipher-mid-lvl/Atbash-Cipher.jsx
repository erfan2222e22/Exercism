const AtbashCipher = () => {
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");

  const encode = (str) => {
    const reversedLetters = [...letters].reverse();
    let codeList = [];
    let res = "";

    for (let i in str) {
      const findIndex = letters.indexOf(str[i].toLowerCase());
      if (findIndex >= 0) codeList.push(reversedLetters[findIndex]);
      else if (!isNaN(+str[i]) && str[i] != " ") codeList.push(str[i]);
    }

    for (let i = 0; i < codeList.length; i += 5) {
      const slicedCodeList = codeList.slice(i, i === 0 ? 5 : i + 5);
      res += codeList.slice(i, i === 0 ? 5 : i + 5).join("");
      if (slicedCodeList.length === 5 && i + 5 !== codeList.length) res += " ";
    }

    return res;
  };

  const decode = (str) => {
    const reversedLetters = [...letters].reverse();
    let res = "";
    for (let i in str) {
      const findIndex = reversedLetters.indexOf(str[i]);
      if (findIndex >= 0) res += letters[findIndex];
      else if (!isNaN(+str[i]) && str[i] != " ") res += str[i];
    }
    return res;
  };

  return (
    <div
      onClick={() => console.log(decode("vcvix rhn"), encode("v"))}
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

export default AtbashCipher;
