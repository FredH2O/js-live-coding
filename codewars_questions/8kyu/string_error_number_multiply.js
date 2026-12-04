function problem(x) {
  //your code here
  if (x === String(x)) return "Error";

  if (x === Number(x)) {
    return x * 50 + 6;
  }
}
