console.log('\n============================= Arrow functions ============================:');
const arrayString = ['a', 'b', 'c', 'd'];
const arrayNumber = new Array(12, 35, 24, 50, 47);
const arrayMixed = ['a', 1, true, 'b', 14, 25, 'c', null, undefined, { a: 'some a' }, [1, 2, 3]];

const verifyArrayArguments = (array) => {
    if (!Array.isArray(array)) {
        console.log('Only arrays are allowed');
        return false;
    }
    return true;
};

const sum = (array) => {
    if (!verifyArrayArguments(array))
        return;

    const initialValue = typeof array[0] === 'number' ? 0 : '';
    const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue);

    console.log(`The sum of all elements in the array is: ${sum}`);

    return sum;
};

sum(arrayString);
sum(arrayNumber);
sum(arrayMixed[9]);

const sumArrayNumberElementsOnly = (array) => {
    if (!verifyArrayArguments(array))
        return;

    const filteredArray = array.filter((item) => typeof item === 'number');
    const sum = filteredArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

    console.log(`The sum of all elements in the array is: ${sum}`);

    return sum;
};

sumArrayNumberElementsOnly(arrayMixed);
