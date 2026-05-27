let tempetaure = 25;

if (tempetaure < 0) {   
    console.log("It's freezing!");
} else if (tempetaure >= 0 && tempetaure <= 15) {
    console.log("It's cold!");
} else if (tempetaure > 15 && tempetaure <= 25) {
    console.log("It's mild!");
} else {
    console.log("It's warm!");
};

switch (tempetaure) {
    case (tempetaure < 0):
        console.log("It's freezing!");
        break;
    case (tempetaure >= 0 && tempetaure <= 15):
        console.log("It's cold!");
        break;
    case (tempetaure > 15 && tempetaure <= 25):
        console.log("It's mild!");
        break;
    default:
        console.log("It's warm!");
}; 

if(number % 2 === 0 && number % 3 === 0) {
    console.log("The number is divisible by both 2 and 3.");
} else if (number % 2 === 0) {
    console.log("The number is divisible by 2.");
} else if (number % 3 === 0) {
    console.log("The number is divisible by 3.");
} else {
    console.log("The number is not divisible by 2 or 3."); 
};

switch (true) {
    case (number % 2 === 0 && number % 3 === 0):
        console.log("The number is divisible by both 2 and 3.");
        break;
    case (number % 2 === 0):
        console.log("The number is divisible by 2.");
        break;
    case (number % 3 === 0):
        console.log("The number is divisible by 3.");
        break;
    default:
        console.log("The number is not divisible by 2 or 3."); 
};




for(let i = 0; i < 10; i++) {
    console.log("Iteration: " + i++);
}

//print even numbers from 1 to 20
for(let i = 1; i <= 20; i++) {
    if(i % 2 === 0) {
        console.log(i + ",");
    }   
};

//calculate sum of all numbers from 1 to 100
let sum = 0;
for(let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("The sum of numbers from 1 to 100 is: " + sum);

const numbers = [1, 2, 3, 4, 5];
for(let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
};


//find largest number in an array
let largest = numbers[0];
const numbers2 = [3,7,2,5,10,6];
for(let i = 1; i < numbers2.length; i++) {
    if(numbers2[i] > largest) {
        largest = numbers2[i];
    }
}
console.log("The largest number in the array is: " + largest);

//print numbersfrom 1 to 10 using while loop
let i = 1;
while(i <= 10) {
    console.log(i);
    i++;
};

//print all even numbers from 1 to 20 using while loop
let j = 1;
while(j <= 20) {
    if(j % 2 === 0) {
        console.log(j);
    }
    j++;
};

//calculate sum of all numbers from 1 to 100 using while loop
let sum2 = 0;
let k = 1;
while(k <= 100) {
    sum2 += k;
    k++;
}
console.log("The sum of numbers from 1 to 100 is: " + sum2);

//print all multiples of 5 less than 50 using while loop
let m = 1;
while(m < 50) {
    if(m % 5 === 0) {
        console.log(m);
    }
    m++;
};

//print numbers from 1 to 10 using do-while loop
let n = 1;
do {
    console.log(n);
    n++;
} while(n <= 10);

//print the sum of numbers from 1 to 100 using do-while loop
let sum3 = 0;
let p = 1;
do {
    sum3 += p;
    p++;
} while(p <= 100);
console.log("The sum of numbers from 1 to 100 is: " + sum3);

//prompt the user to enter a number greater than 10. 
let userInput;
do {
    userInput = parseInt(prompt("Please enter a number greater than 10:"));
} while(isNaN(userInput) || userInput <= 10);
console.log("You entered: " + userInput);

//create a simple guessing game where the user has to guess a random number between 1 and 10.  
let randomNumber = Math.floor(Math.random() * 10) + 1;
let guess;
do {
    guess = parseInt(prompt("Guess a number between 1 and 10:"));
} while(isNaN(guess) || guess < 1 || guess > 10);
if(guess === randomNumber) {
    console.log("Congratulations! You guessed the correct number.");
} else {
    console.log("Sorry, the correct number was: " + randomNumber);
}