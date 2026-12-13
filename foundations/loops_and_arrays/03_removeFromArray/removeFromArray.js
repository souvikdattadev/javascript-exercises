const removeFromArray = function (arr, ...remove) {
    let removeItems = remove.flat(Infinity)
let newArr = [];
for (const element of arr) {
    if (!removeItems.includes(element)) {
        newArr.push(element)
    }
}
return newArr
}

console.log(removeFromArray([1, 11, 2, 2, 2, 3, 4, 6, 5], 2, 3, 4, [5, [6, 66]]));
// console.log(removeFromArray([1, 2, 2, 2, 3, 4, 5, 66], 3, 4));
// removeFromArray([1, 2, 3, 4], 2, 3, 4, );

// Do not edit below this line
module.exports = removeFromArray;
