const KindergartenGarden = () => {
  const students = ["Samantha", "Patricia", "Xander", "Roger"];

  const PLANT_CODES = {
    G: "grass",
    C: "clover",
    V: "violets",
    R: "radishes",
  };

  class Garden {
    constructor(diagram, student = students) {
      this.diagram = diagram;
      this.student = student;
    }

    plants(student) {
      const findNameIndex = this.student.sort().indexOf(student);
      const indexOfEnter = this.diagram.indexOf("\n");
      const fristHalf = this.diagram.slice(0, indexOfEnter);
      const secendHalf = this.diagram.slice(
        indexOfEnter + 1,
        this.diagram.length,
      );
      const res = [];

      let sliceCounter = 0;

      for (let i = 0; i <= findNameIndex; i++) {
        i === 0 ? (sliceCounter = 2) : (sliceCounter += 2);
        if (i === findNameIndex) {
          const plantNames = [
            ...fristHalf.slice(sliceCounter - 2, sliceCounter),
            ...secendHalf.slice(sliceCounter - 2, sliceCounter),
          ];
          plantNames.forEach((it) => res.push(PLANT_CODES[it]));
        }
      }

      return res;
    }
  }

  const diagram = "VCRRGVRG\nRVGCCGCV";
  const show = new Garden(diagram);
  const name = "Patricia";

  return (
    <div
      onClick={() => console.log(show.plants(name))}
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

export default KindergartenGarden;
