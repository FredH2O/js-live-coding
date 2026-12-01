function solve(s) {
  //..

  let splitString = s.split("");

  let uppercase = 0;
  let lowercase = 0;

  for (n = 0; n < splitString.length; n++) {
    if (splitString[n] === splitString[n].toUpperCase()) {
      uppercase++;
    } else if (splitString[n] === splitString[n].toLowerCase()) {
      lowercase++;
    }
  }

  if (uppercase > lowercase) {
    return s.toUpperCase();
  } else if (lowercase > uppercase) {
    return s.toLowerCase();
  } else {
    return s.toLowerCase();
  }
}
