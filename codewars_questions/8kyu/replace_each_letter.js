function dnaStrand(dna) {
  let result = dna
    .split("")
    .map((letter) => {
      if (letter === "T") return "A";
      if (letter === "A") return "T";
      if (letter === "C") return "G";
      if (letter === "G") return "C";
    })
    .join("");

  return result;
}
