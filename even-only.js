function sumOfEvenNumbers(numbers){
    const sum = [];
    let total = 0;
    for(const number of numbers){
        if(number % 2 === 0){
            sum.push(number);
        }
    }
    for(const number of sum){
        total = total + number;
    }
    return total;
}

const numbers = [10, 11, 20, 30, 33, 55];
const evens = sumOfEvenNumbers(numbers)
console.log('Sum of even numbers is' ,evens)