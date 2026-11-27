function hero(bullets, dragons) {
  //Get Coding!
  let dragonHealth = dragons * 2;

  if (dragonHealth > bullets) {
    return false;
  } else {
    return true;
  }
}
