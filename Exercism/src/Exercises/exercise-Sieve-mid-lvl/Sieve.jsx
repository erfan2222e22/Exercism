const Sieve = () => {
  const fristNumber = (num) => {
    for (let i = 2; i < num; i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const primes = (input) => {
    if (input <= 0) {
      throw new Error("there is no zeroth prime");
    }

    const res = [];
    for (let i = 2; i <= input; i++) if (fristNumber(i)) res.push(i);
    
    return res;
  };

  return (
    <div
      onClick={() => console.log(primes(1000))}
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
export default Sieve;
