/*
    2. Find the Second Smallest Number
*/

const arr = [8, 2, 15, 4, 1, 10];

// Output:
// 2

let firstNum = Infinity;
let secondNum = Infinity;

for(let i=0; i < arr.length;i++){
    if(arr[i] < firstNum){
        secondNum = firstNum;
        firstNum = arr[i];
    }else if(arr[i] < secondNum){
        secondNum = arr[i];
    }
}
console.log(secondNum)