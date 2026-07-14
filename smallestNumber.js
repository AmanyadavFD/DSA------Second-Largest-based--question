const arr = [8, 2, 15, 4, 1, 10];
let smallestNum = Infinity;

for(let i =0; i < arr.length;i++){
    if(arr[i] < smallestNum){
        smallestNum = arr[i];
    }
}
console.log(smallestNum);