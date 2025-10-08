console.log('\n============================= Functions ============================:');
const stringArray = ['a', 'b', 'c', 'd'];
const numberArray = new Array<number>(12, 35, 24, 50, 47);
const stringAndNumberArray: (string | number)[] = [0, 'q', 6, 'ddd'];
const mixedArray = ['a', 1, true, 'b', 14, 25, 'c', null, undefined, { a: 'some a' }, [1, 2, 3]];

function sum(array: (number | string)[]): number | string {
    let elementsSum;

    if (array.every((item) => typeof item === 'number')) {
        elementsSum = (array as number[]).reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    } else {
        const stringedArray = array.map((item) => item.toString());
        elementsSum = (stringedArray as string[]).reduce((accumulator, currentValue) => accumulator + currentValue, '');
    }

    console.log(`The sum of all elements in the array is: ${elementsSum}`);
    return elementsSum;
}

sum(stringArray);
sum(numberArray);
sum(stringAndNumberArray);

function sumArrayNumberElementsOnly(array: unknown[]): number {
    const filteredArray = array.filter((item) => typeof item === 'number');
    const elementsSum = filteredArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

    console.log(`The sum of all elements in the array is: ${elementsSum}`);
    return elementsSum;
}

sumArrayNumberElementsOnly(mixedArray);
