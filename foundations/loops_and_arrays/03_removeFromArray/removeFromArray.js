// const removeFromArray = function (arr, ...remove) {
//   let removeItems = remove.flat(Infinity);
//   let newArr = [];
//   for (const e of arr) {
    // console.log("e of arr:- ", e);

    // for (const item of removeItems) {
    //   for (let i = 0; i < removeItems.length; i++) {
    //     if (e !== removeItems[i] && !newArr.includes(e)) {
            
        //   newArr.push(e);
        //   console.log(i);
//          ([1, 2, 3, 4], 2, 3, 4));
          // console.log("item in item loop:-" ,item);
          // console.log("e in item loop:- ", e);
          // console.log("each push--" ,newArr);
    //     } 
    //   }
    // }
//   }
//   return newArr;
  // console.log( arguments);
  // console.log(arr, removeItems);
// };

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
