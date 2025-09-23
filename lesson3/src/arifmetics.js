const number1 = 10;
const number2 = 5;
const bigInteger1 = 9007199254740991n;
const bigInteger2 = 12345678901234567890n;
const str1 = 'Hello, ';
const str2 = 'World!';
const boolTrue = true;
const boolFalse = false;
const stringNumber1 = '12';
const stringNumber2 = '3';
const zero = 0;
const negativeNumber = -3;
const numberNotNan = NaN;
const nullValue = null;
const undefinedValue = undefined;
const objectValue1 = { a: 'some a1' };
const objectValue2 = { a: 'some a2', b: 'some b2' };
let addAssign = 7;
let subtractAssign = 8;
let multiplyAssign = 9;
let divideAssign = 3;
let preIncrement = 10;
let postIncrement = 20;
let preDecrement = 30;
let postDecrement = 40;

console.log('\n======================== Arithmetic operations ========================:');
console.log('=======================================================================:');

console.log('\n=== same types - numbers ===:');
const sum = number1 + number2;
console.log(`Sum ${number1} and ${number2} should be 15: ${sum}`);

const subtraction = number1 - number2;
console.log(`Subtraction between ${number1} and ${number2} should be 5: ${subtraction}`);

const multiplication = number1 * number2;
console.log(`Multiplication ${number1} by ${number2} should be 50: ${multiplication}`);

const division = number1 / number2;
console.log(`Division ${number1} by ${number2} should be 2: ${division}`);

const modulus = number1 % number2;
console.log(`Modulus ${number1} by ${number2} should be 0: ${modulus}`);

const exponentiation = number1 ** number2;
console.log(`Exponentiation ${number1} to the power of ${number2} should be 100000: ${exponentiation}`);

console.log('\n=== same types - bigints ===:');
const bigIntSum = bigInteger1 + bigInteger2;
console.log(`BigInt Sum ${bigInteger1} and ${bigInteger2} should be 12354686100489308881: ${bigIntSum}`);

const bigIntSubtraction = bigInteger2 - bigInteger1;
console.log(`BigInt Subtraction between ${bigInteger2} and ${bigInteger1} should be 12336671701979826899: ${bigIntSubtraction}`);

const bigIntMultiplication = bigInteger1 * bigInteger2;
console.log(
    `BigInt Multiplication ${bigInteger1} by ${bigInteger2} should be 111199989798471576532525057755378990: ${bigIntMultiplication}`
);

const bigIntDivision = bigInteger2 / bigInteger1;
console.log(`BigInt Division ${bigInteger2} by ${bigInteger1} should be 1370: ${bigIntDivision}`);

console.log('\n=== same types - strings ===:');
const concatenation = str1 + str2;
console.log(`Concatenation two strings ${str1} and ${str2} should be 'Hello, World!': ${concatenation}`);

const stringSubtraction = str1 - str2;
console.log(`String Subtraction between ${str1} and ${str2} should be NaN: ${stringSubtraction}`);

console.log('\n=== same types - booleans ===:');
const boolSum = boolTrue + boolFalse;
console.log(`Boolean Sum ${boolTrue} and ${boolFalse} should be 1: ${boolSum}`);

const boolSubtraction = boolTrue - boolFalse;
console.log(`Boolean Subtraction ${boolTrue} and ${boolFalse} should be 1: ${boolSubtraction}`);

const boolMultiplication = boolTrue * boolFalse;
console.log(`Boolean Multiplication ${boolTrue} and ${boolFalse} should be 0: ${boolMultiplication}`);

const boolDivision = boolTrue / boolFalse;
console.log(`Boolean Division ${boolTrue} and ${boolFalse} should be Infinity: ${boolDivision}`);

console.log('\n=== same types - objects ===:');
const objectSum = objectValue1 + objectValue2;
console.log(
    `Object Sum ${JSON.stringify(objectValue1)} and ${JSON.stringify(objectValue2)} should be '[object Object][object Object]': ${objectSum}`
);

console.log('\n=== assignment operations ===:');
addAssign += number2;
console.log(`Add and Assign 7 += 5 should be 12: ${addAssign}`);

subtractAssign -= number2;
console.log(`Subtract and Assign 8 -= 5 should be 3: ${subtractAssign}`);

multiplyAssign *= number2;
console.log(`Multiply and Assign 9 *= 5 should be 45: ${multiplyAssign}`);

divideAssign /= number2;
console.log(`Divide and Assign 3 /= 5 should be 0.6: ${divideAssign}`);

console.log('\n=== increment and decrement operations ===:');
const preIncrementResult = ++preIncrement;
console.log(`Pre-increment ++10 should be 11: ${preIncrementResult}`);

const postIncrementResult = postIncrement++;
console.log(`Post-increment 20++ should be 20 (before increment): ${postIncrementResult}, after increment: ${postIncrement}`);

const preDecrementResult = --preDecrement;
console.log(`Pre-decrement --30 should be 29: ${preDecrementResult}`);

const postDecrementResult = postDecrement--;
console.log(`Post-decrement 40-- should be 40 (before decrement): ${postDecrementResult}, after decrement: ${postDecrement}`);

console.log('\n=== mixed types operations and contextual conversions ===:');
const mixedSumNumberAndBigInt = number1 + parseInt(bigInteger1, 10);
console.log(`Mixed Sum number ${number1} and BigInt ${bigInteger1} should be 9007199254741000: ${mixedSumNumberAndBigInt}`);

const mixedSumNumberAndString = number1 + stringNumber1;
console.log(`Mixed Sum number ${number1} and string number ${stringNumber1} should be '1012': ${mixedSumNumberAndString}`);

const mixedSumStringNumberAndStringNumber = stringNumber1 + stringNumber2;
console.log(
    `Mixed Sum string number ${stringNumber1} and string number ${stringNumber2} should be '123': ${mixedSumStringNumberAndStringNumber}`
);

const mixedSubtractionStringNumberAndStringNumber = stringNumber1 - stringNumber2;
console.log(
    `Mixed Subtraction string number ${stringNumber1} and string number ${stringNumber2} should be 9: ${mixedSubtractionStringNumberAndStringNumber}`
);

const mixedMultiplicationStringNumberAndStringNumber = stringNumber1 * stringNumber2;
console.log(
    `Mixed Multiplication string number ${stringNumber1} and string number ${stringNumber2} should be 36: ${mixedMultiplicationStringNumberAndStringNumber}`
);

const mixedDivisionStringNumberAndStringNumber = stringNumber1 / stringNumber2;
console.log(
    `Mixed Division string number ${stringNumber1} and string number ${stringNumber2} should be 4: ${mixedDivisionStringNumberAndStringNumber}`
);

const mixedSumNumberAndBoolean = number1 + boolTrue;
console.log(`Mixed Sum number ${number1} and boolean ${boolTrue} should be 11: ${mixedSumNumberAndBoolean}`);

const mixedSubtractionNumberAndBoolean = number1 - boolFalse;
console.log(`Mixed Subtraction number ${number1} and boolean ${boolFalse} should be 10: ${mixedSubtractionNumberAndBoolean}`);

const mixedMultiplicationNumberAndBoolean = number1 * boolTrue;
console.log(`Mixed Multiplication number ${number1} and boolean ${boolTrue} should be 10: ${mixedMultiplicationNumberAndBoolean}`);

const mixedMultiplicationNumberAndString = number1 * stringNumber1;
console.log(
    `Mixed Multiplication number ${number1} by string number ${stringNumber1} should be 120: ${mixedMultiplicationNumberAndString}`
);

const mixedSumNumberAndNull = number1 + nullValue;
console.log(`Mixed Sum number ${number1} and null should be 10: ${mixedSumNumberAndNull}`);

const mixedSubtractionNumberAndNull = number1 - nullValue;
console.log(`Mixed Subtraction number ${number1} and null should be 10: ${mixedSubtractionNumberAndNull}`);

const mixedSumNumberAndUndefined = number1 + undefinedValue;
console.log(`Mixed Sum number ${number1} and undefined should be NaN: ${mixedSumNumberAndUndefined}`);

const mixedSumNumberAndObject = number1 + objectValue1;
console.log(`Mixed Sum number ${number1} and object should be '10[object Object]': ${mixedSumNumberAndObject}`);

const mixedSumNaNAndNumber = numberNotNan + number1;
console.log(`Mixed Sum NaN and number ${number1} should be NaN: ${mixedSumNaNAndNumber}`);

const mixedSumNegativeAndNumber = negativeNumber + number1;
console.log(`Mixed Sum negative number ${negativeNumber} and number ${number1} should be 7: ${mixedSumNegativeAndNumber}`);

console.log('\n=== edge cases ===:');
const infinityDivision = number1 / zero;
console.log(`Division ${number1} by zero ${zero} should be Infinity: ${infinityDivision}`);

const nanOperation = number1 * str2;
console.log(`Multiplication ${number1} with non-numeric string ${str2} should be NaN: ${nanOperation}`);
