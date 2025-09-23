const str1 = 'Hello, ';
const jsDay = new Date().getDay();
const isoDay = jsDay === 0 ? 7 : jsDay;
let dayName;

console.log('\n============================ Switch logic ==============================:');
console.log('========================================================================:');

switch (str1) {
    case 'Hello, ':
        console.log('Greeting detected');
        break;
    case 'Goodbye, ':
        console.log('Farewell detected');
        break;
    default:
        console.log('Unknown greeting');
        break;
}

switch (isoDay) {
    case 1:
        dayName = 'Monday';
        break;
    case 2:
        dayName = 'Tuesday';
        break;
    case 3:
        dayName = 'Wednesday';
        break;
    case 4:
        dayName = 'Thursday';
        break;
    case 5:
        dayName = 'Friday';
        break;
    case 6:
        dayName = 'Saturday';
        break;
    case 7:
        dayName = 'Sunday';
        break;
    default:
        dayName = 'Invalid day';
        break;
}

console.log(`The day of the week is: ${dayName}`);
