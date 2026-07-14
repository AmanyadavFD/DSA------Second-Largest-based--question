/*
    6. Find the Minimum Odd Number
*/

const arr = [10, 5, 8, 3, 7, 12];

// Output:
// 3

let minimumOdd = Infinity;

for(let i = 0; i < arr.length;i++){
    if(arr[i] % 2 !== 0){
        console.log("ODD")
        if(arr[i] < minimumOdd){
            minimumOdd = arr[i];
        }
    }else{
        console.log("Evem")
    }
}
console.log(minimumOdd);