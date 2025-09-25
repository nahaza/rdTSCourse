const number1 = 10;
const number2 = 5;

console.log('\n========= Decision making with if-else and ternary operator =========:');
console.log('=====================================================================:');
if (number1 > number2) {
    console.log(`${number1} is greater than ${number2}`);
} else if (number1 === number2) {
    console.log(`${number1} is equal to ${number2}`);
} else {
    console.log(`${number1} is less than ${number2}`);
}

const isNumber1Positive = number1 > 0 ? 'positive' : 'non-positive';
console.log(`The number ${number1} is ${isNumber1Positive}`);
