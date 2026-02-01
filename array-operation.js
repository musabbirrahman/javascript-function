function sum(numbers){
    let sum = 0;
    for(const number of numbers){
        sum = sum + number;
    }
    return sum;
}
const numbs = [10, 20, 30, 40 , 50]

const total = sum(numbs)
console.log(total)