function grow(x) {
  let total = x.reduce((acc, num) => {
    return num * acc;
  }, 1);

  return total;
}
