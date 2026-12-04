function getDivisorsCnt(n) {
  let count = 0;

  for (let z = 1; z <= Math.sqrt(n); z++) {
    if (n % z === 0) {
      count += z * z === n ? 1 : 2;
    }
  }

  return count;
}
