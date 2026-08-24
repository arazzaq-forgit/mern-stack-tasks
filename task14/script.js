let num = 153;
let n = 5;

// sum of first n numbers
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i;
}

// table of n 
let table = "";
for (let i = 1; i <= 10; i++) {
  table += n + " x " + i + " = " + (n * i) + "\n";
}

// sum of digits
let temp = num;
let digitSum = 0;
while (temp > 0) {
  digitSum += temp % 10;
  temp = Math.floor(temp / 10);
}

// armstrong check (sum of each digit cubed)
let temp2 = num;
let armstrongSum = 0;
while (temp2 > 0) {
  let d = temp2 % 10;
  armstrongSum += d * d * d;
  temp2 = Math.floor(temp2 / 10);
}
let isArmstrong = armstrongSum === num;

// prime check
let isPrime = num > 1;
for (let i = 2; i <= Math.sqrt(num); i++) {
  if (num % i === 0) {
    isPrime = false;
    break;
  }
}

// factors
let factors = [];
for (let i = 1; i <= num; i++) {
  if (num % i === 0) {
    factors.push(i);
  }
}

console.log("Number: " + num);
console.log("Sum of first " + n + " numbers: " + sum);
console.log("Table of " + n + ":");
console.log(table);
console.log("Sum of its digits: " + digitSum);
console.log("Is it an Armstrong number? " + (isArmstrong ? "Yes" : "No"));
console.log("Is it a prime number? " + (isPrime ? "Yes" : "No"));
console.log("Factors: " + factors.join(", "));
