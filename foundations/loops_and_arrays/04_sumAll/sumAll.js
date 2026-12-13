const sumAll = function (a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    return "ERROR";
  }
  if (a < 0 || b < 0) {
    return "ERROR";
  }
  let numbers = [];
  if (a < b) {
    for (let i = a; i <= b; i++) {
      numbers.push(i);
    }
  } else {
    for (let i = b; i <= a; i++) {
      numbers.push(i);
    }
  }
  return numbers.reduce( (acc, curr) => acc + curr)
};

// Do not edit below this line
module.exports = sumAll;
