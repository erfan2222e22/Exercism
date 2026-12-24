const ProteinTranslation = () => {
  const translate = (str) => {
    const list = {
      AUG: "Methionine",
      UUU: "Phenylalanine",
      UUC: "Phenylalanine",
      UUA: "Leucine",
      UUG: "Leucine",
      UCU: "Serine",
      UCC: "Serine",
      UCA: "Serine",
      UCG: "Serine",
      UGC: "Serine",
      UAU: "Tyrosine",
      UAC: "Tyrosine",
      UGU: "Cysteine",
      UGG: "Tryptophan",
      UAA: "STOP",
      UAG: "STOP",
      UGA: "STOP",
    };

    if (str?.length === 3 && list[str] != "STOP" && list[str] !== undefined) {
      return [list[str]];
    }

    const res = [];

    for (let i = 0; i <= str?.length - 1; i += 3) {
      const slice = str.slice(i, i + 3);
      if (list[slice] === "STOP") break;
      if (list[slice] === undefined) {
        throw new Error("Invalid codon");
      }
      res.push(list[slice]);
    }

    return res;
  };

  return (
    <div
      onClick={() => console.log(translate("XYZ"))}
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

export default ProteinTranslation;
