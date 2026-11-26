var capitals = function (word) {
  // Write your code here

  let checkWord = word.split("");
  let numbers = [];

  for (n = 0; n < checkWord.length; n++) {
    if (checkWord[n] === checkWord[n].toUpperCase()) {
      numbers.push(n);
    }
  }

  return numbers;
};
