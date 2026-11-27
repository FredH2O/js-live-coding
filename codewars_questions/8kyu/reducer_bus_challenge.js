var number = function (busStops) {
  // Good Luck!

  let result = busStops.reduce((acc, num) => {
    return acc + num[0] - num[1];
  }, 0);

  return result;
};
