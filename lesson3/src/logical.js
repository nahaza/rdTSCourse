const number1 = 10;
const number2 = 5;
const str1 = 'Hello, ';
const str2 = 'World!';
const boolTrue = true;
const boolFalse = false;
const stringNumber1 = '12';
const numberNotNan = NaN;
const nullValue = null;
const undefinedValue = undefined;
const objectValue1 = { a: 'some a1' };
const objectValue2 = { a: 'some a2', b: 'some b2' };

console.log('\n======================= Logical operations =======================:');
console.log('==================================================================:');

console.log('\n=== comparison operations for same types - numbers ===:');
console.log(`Is ${number1} greater than ${number2}? should be true:`, number1 > number2);
console.log(`Is ${number1} less than ${number2}? should be false:`, number1 < number2);
console.log(`Is ${number1} equal to ${number2}? should be false:`, number1 === number2);
console.log(`Is ${number1} not equal to ${number2}? should be true:`, number1 !== number2);
console.log(`Is ${number1} greater than or equal to ${number2}? should be true:`, number1 >= number2);
console.log(`Is ${number1} less than or equal to ${number2}? should be false:`, number1 <= number2);

console.log('\n=== comparison operations for same types - strings ===:');
console.log(`Is "${str1}" greater than "${str2}"? should be false:`, str1 > str2);
console.log(`Is "${str1}" less than "${str2}"? should be true:`, str1 < str2);
console.log(`Is "${str1}" equal to "${str2}"? should be false:`, str1 === str2);
console.log(`Is "${str1}" not equal to "${str2}"? should be true:`, str1 !== str2);
console.log(`Is "${str1}" greater than or equal to "${str2}"? should be false:`, str1 >= str2);
console.log(`Is "${str1}" less than or equal to "${str2}"? should be true:`, str1 <= str2);

console.log('\n=== comparison operations for same types - booleans ===:');
console.log(`Is ${boolTrue} greater than ${boolFalse}? should be true:`, boolTrue > boolFalse);
console.log(`Is ${boolTrue} less than ${boolFalse}? should be false:`, boolTrue < boolFalse);
console.log(`Is ${boolTrue} equal to ${boolFalse}? should be false:`, boolTrue === boolFalse);
console.log(`Is ${boolTrue} not equal to ${boolFalse}? should be true:`, boolTrue !== boolFalse);
console.log(`Is ${boolTrue} greater than or equal to ${boolFalse}? should be true:`, boolTrue >= boolFalse);
console.log(`Is ${boolTrue} less than or equal to ${boolFalse}? should be false:`, boolTrue <= boolFalse);

console.log('\n=== comparison operations for mixed types ===:');
console.log(`Is ${number1} equal to "${stringNumber1}"? should be false:`, number1 === stringNumber1);
console.log(`Is ${boolTrue} not equal to 1? should be true:`, boolTrue !== 1);
console.log(`Is string ${stringNumber1} equal to number 12? should be false:`, stringNumber1 === 12);
console.log(`Is ${stringNumber1} automatically converted to number equal to number 12? should be true:`, stringNumber1 == 12);
console.log(`Is ${nullValue} equal to ${undefinedValue}? should be false:`, nullValue === undefinedValue);
console.log('Is NaN equal to NaN? should be false:', numberNotNan === numberNotNan);
console.log(`Is ${objectValue1} equal to ${objectValue2}? should be false:`, objectValue1 === objectValue2);
console.log(`Is ${str1} greater than ${number1}? should be false:`, str1 > number1);

console.log('\n=== logical operations AND, OR, NOT ===:');
console.log(`Logical AND between ${boolTrue} and ${boolFalse} should be false:`, boolTrue && boolFalse);
console.log(`Logical AND between ${boolTrue} and true should be true:`, boolTrue && true);
console.log(`Logical OR between ${boolTrue} and ${boolFalse} should be true:`, boolTrue || boolFalse);
console.log(`Logical NOT of ${boolTrue} should be false:`, !boolTrue);
console.log(`Logical NOT of ${boolFalse} should be true:`, !boolFalse);

const nullishAssignment1 = nullValue ?? number1;
console.log(`Nullish coalescing of ${nullValue} with ${number1} should be ${number1}`, nullishAssignment1);
