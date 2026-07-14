/*
    3. Find the Third Largest Number
*/

const arr = [12, 5, 9, 20, 18, 15];

let firstNum = -Infinity;
let secondNum = -Infinity;
let thirdLargest = -Infinity;

for(let i = 0; i < arr.length;i++){
    if(arr[i] > firstNum){
        secondNum = firstNum;
        firstNum = arr[i];
    }else if(arr[i] > secondNum){
        thirdLargest = secondNum;
        secondNum = arr[i];
    }else if(arr[i] > thirdLargest){
        thirdLargest = arr[i];
    }
}
console.log(thirdLargest)

// Output:
// 15