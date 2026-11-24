function combat(health, damage) {
  let damageToHealth = health - damage;

  if (damage > health) {
    return 0;
  }

  return damageToHealth;

  // Write your code here
}
