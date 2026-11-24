function sumMix(x) {
  let total = x.reduce((acc, num) => {
    let number = Number(num);

    acc = acc + number;

    return acc;
  }, 0);

  return total;
}
