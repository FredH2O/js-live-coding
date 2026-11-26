function saleHotdogs(n) {
  if (n < 5) {
    return n * 100;
  } else if (n <= 9) {
    return n * 95;
  } else {
    return n * 90;
  }
}
