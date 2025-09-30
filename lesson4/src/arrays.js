console.log('\n============================= Arrays ============================:');
const arrayString = ['a', 'b', 'c', 'd'];
const arrayNumber = new Array(12, 35, 24, 50, 47);
const arrayBoolean = [true, false, true];
const arrayMixed = ['a', 1, true, 'b', 14, 25, 'c', null, undefined, { a: 'some a' }, [1, 2, 3]];

console.log('For each iteration:');
arrayString.forEach((element, index) => {
    const arrayNumberElement = arrayNumber[index] ?? 'no corresponding element';
    console.log(
        `arrayString element at index ${index} is "${element}" with the combination from arrayNumber element at the same index: "${arrayNumberElement}"`
    );
});

console.log('Map iteration:');
arrayString.map((element, index) => {
    console.log(`arrayString element with the combination with its index is "${element}${index}"`);
});

const arrayOfNumbersDoubled = arrayNumber.map((element) => element * 2);
console.log('arrayNumber with all elements doubled:', arrayOfNumbersDoubled);

console.log('Filter:');
const arrayMixedFiltered = (type) => {
    const filteredArray = arrayMixed.filter((element) => typeof element === type);
    console.log(`Filtered arrayMixed with type "${type}":`, filteredArray);
};

arrayMixedFiltered('string');
arrayMixedFiltered('object');

console.log('Find:');
const findNumber = 35;
const foundElement = arrayNumber.find((element) => element === findNumber);
if (foundElement !== undefined) {
    console.log(`Element ${findNumber} found in arrayNumber:`, foundElement);
} else {
    console.log(`Element ${findNumber} not found in arrayNumber.`);
}

console.log('Sort without mutating the original array:');
const arrayNumberSorted = arrayNumber.toSorted((a, b) => a - b);
console.log('Sorted arrayNumber:', arrayNumberSorted);
console.log('Original arrayNumber after sort:', arrayNumber);

console.log('Concat:');
const arrayNumberConcat = arrayNumber.concat([60, 70, 80]);
console.log('New array after concat:', arrayNumberConcat);

console.log('Includes:');
const includesElement = arrayMixed.includes(null);
console.log('Does arrayMixed includes null?', includesElement);

console.log('Join:');
const arrayBooleanJoined = arrayBoolean.join(', ');
console.log('Joined arrayBoolean:', arrayBooleanJoined);

console.log('Reduce:');
const arrayNumberSum = arrayNumber.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(`The sum of all elements in arrayNumber is: ${arrayNumberSum}`);

console.log('Some:');
const someGreaterThan40 = arrayNumber.some((element) => element > 40);
console.log('Is there any element in arrayNumber greater than 40?', someGreaterThan40);

console.log('Changes to arrayMixed:');
arrayMixed.shift();
console.log('arrayMixed after shift:', arrayMixed);
arrayMixed.unshift('new start');
console.log('arrayMixed after unshift:', arrayMixed);
arrayMixed.pop();
console.log('arrayMixed after pop:', arrayMixed);
arrayMixed.push('new element');
console.log('arrayMixed after push:', arrayMixed);
