const DiffieHellman = () => {
  class Diffiehellman {
    constructor(p, g) {
      this.testing(p, g);
      this.p = p;
      this.g = g;
    }

    testing(p, g) {
      let counter = 2;
      do {
        if (p >= 9999 || g >= 9999) throw new Error();
        break;
      } while (counter < p);
      {
        if (p % counter === 0) throw new Error();
        counter++;
      }
    }

    getPublicKey(privateKey) {
      if (privateKey <= 1 || privateKey >= this.p) throw new Error();
      return this.g ** privateKey % this.p;
    }

    getSecret(theirPublicKey, myPrivateKey) {
      return theirPublicKey ** myPrivateKey % this.p;
    }

    getPrivateKey(maxNumber) {
      const randomeNum = Math.floor(Math.random() * maxNumber);
      if (randomeNum > 1) return randomeNum;
      else return this.getPrivateKey(maxNumber);
    }
  }
  
  const show = new Diffiehellman(11, 13);

  return (
    <div
      onClick={() => console.log(Diffiehellman.getPrivateKey(12))}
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
export default DiffieHellman;
