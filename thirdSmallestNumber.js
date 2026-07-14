/*
    4. Find the Third Smallest Number
*/

const arr = [12, 5, 9, 20, 18, 15];

// Output:
// 12

let firstNum = Infinity;
let secondNum = Infinity;
let thirdSmallest = Infinity;

for(let i = 0; i < arr.length;i++){
    if(arr[i] < firstNum){
        secondNum = firstNum;
        firstNum = arr[i];
    }else if(arr[i] < secondNum){
        thirdSmallest = secondNum;
        secondNum = arr[i];
    }else if(arr[i] < thirdSmallest){
        thirdSmallest = arr[i];

    }
}
console.log(thirdSmallest)