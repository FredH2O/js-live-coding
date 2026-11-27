function addLength(str) {
  //start-here
  let strArray = str.split(" ");

  console.log(strArray);
  let array = [];

  for (n = 0; n < strArray.length; n++) {
    strArray[n].length;

    array.push(`${strArray[n]} ${strArray[n].length}`);
  }

  return array;
}
