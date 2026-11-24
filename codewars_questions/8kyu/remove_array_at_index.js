function gooseFilter(birds) {
  var geese = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"];

  // return an array containing all of the strings in the input array except those that match strings in geese

  for (i = 0; i < birds.length; i++) {
    if (geese.includes(birds[i])) {
      birds.splice(i, 1);
      i--;
    }
  }

  return birds;
}
