/*
5. Find the Maximum Even Number
*/

const arr = [3, 8, 12, 5, 7, 20];

// Output:
// 20

let maxEvenNum = 0;

for(let i = 0; i < arr.length;i++){
    if(arr[i] % 2 === 0){
        if(arr[i] > maxEvenNum){
            maxEvenNum = arr[i];
        }
    }
}
console.log(maxEvenNum)