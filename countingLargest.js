/*
    Level 2 - Counting + Largest
    7. Count how many times the largest number appears.
*/

const arr = [5, 10, 20, 20, 3, 20];

// Output:
// 3

let count = 0; 
let  largestNum = -Infinity;

for(let i = 0; i < arr.length;i++){
    if(arr[i] > largestNum){
        largestNum = arr[i];
        count++;
    }
}
// console.log(largestNum);
console.log(count)