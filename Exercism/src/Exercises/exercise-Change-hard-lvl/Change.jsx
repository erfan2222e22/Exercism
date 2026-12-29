const Change = () => {
  const sum = (array, target) => {
    const dp = new Array(target + 1).fill(Infinity);
    dp[0] = 0;
    const lastCoin = new Array(target + 1).fill(null);

    for (let amount = 1; amount <= target; amount++) {
      for (const coin of array) {
        if (coin <= amount && dp[amount - coin] + 1 < dp[amount]) {
          dp[amount] = dp[amount - coin] + 1;
          lastCoin[amount] = coin;
        }
      }
    }
    const result = [];
    let remaining = target;
    while (remaining > 0) {
      result.push(lastCoin[remaining]);
      remaining -= lastCoin[remaining];
    } 
  };

  return (
    <div
      onClick={() => console.log(sum([2, 5, 10, 25, 100], 15))}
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

export default Change;
