let payRateUSD = 80;

let hour = 5;

let daysOfWeek = 7;

let workDays = 5;

let workHours = 5;

let freeDays = 10;

let projectHours = 40;

let space = ((freeDays - (daysOfWeek - workDays)) * workHours);

console.log(space);

if ((freeDays - (daysOfWeek - workDays)) * 5 >= projectHours) {
    console.log(true);
} else {
    console.log(false);
}


let price = space * payRateUSD;

console.log(price + "$");