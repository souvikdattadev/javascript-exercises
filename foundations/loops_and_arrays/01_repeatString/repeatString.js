const repeatString = function (str, n) {
  let newStr = "";
  if (n < 0) {
    return "ERROR";
  } else {
    for (let i = 1; i <= n; i++) {
      newStr += str;
    }
    return newStr;
  }
};

// console.log(repeatString("hello", 5));

// Do not edit below this line
module.exports = repeatString;
