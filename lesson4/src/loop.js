console.log('\n============================= Loops ============================:');
console.log('Loop from 0 to 9 including:');
for (let i = 0; i <= 9; i++) {
    console.log('Iteration number: ' + i);
}

let j = 0;
console.log('While loop from 0 to 9 including:');
while (j <= 9) {
    console.log('Iteration number: ' + j);
    j++;
}

let k = 0;
console.log('Do...while loop from 0 to 9 including:');
do {
    console.log('Iteration number: ' + k);
    k++;
} while (k <= 9);

console.log('Loop from 100 to 0 including with step 10:');
for (let i = 100; i >= 0; i -= 10) {
    console.log('Iteration number: ' + i);
}

let m = 100;
console.log('While loop from 100 to 0 including with step 10:');
while (m >= 0) {
    console.log('Iteration number: ' + m);
    m -= 10;
}

let n = 100;
console.log('Do...while loop from 100 to 0 including with step 10:');
do {
    console.log('Iteration number: ' + n);
    n -= 10;
} while (n >= 0);
