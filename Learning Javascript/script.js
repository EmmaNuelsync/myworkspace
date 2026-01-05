// let carName = "Audi";
// document.getElementById("test").innerHTML = carName;

// let x = 5 + 2 + 3;
// console.log(x);

// let X = 5;
// let y = 2;
// let z = X * y;
// console.log(z);

// let p = 5;
// let q = 2;
// let w = p % q;
// console.log(w);

// Third Assignmet
let a = 5,
    b = 10,
    c = 12,
    d = 4,
    e = 20;

let sum = a + b + c + d + e;
console.log(sum);

let sub = e - c - d;
console.log(sub);

let div = e / a;
console.log(div);

let mut = d * a * c;
console.log(mut);

let total = (sum - sub) + div;
console.log(total);

let exp = div ** 2;
console.log(exp);

// First Assignment
let firstScore = 40;
let secondScore = 80;

let passMark = (firstScore > 70) ? "pass" : "fail";
console.log(passMark);

let failMark = (secondScore > 70) ? "pass" : "fail";
console.log(failMark);

let compare = (firstScore < secondScore) ? "less than" : "greater than";
console.log(compare);

// Second Assignment
let score1 = 10;
let score2 = 15;
let score3 = 20;
let totalScore = score1 + score2 + score3;
console.log(totalScore);

// let score1 = 20;

const mask = "blue";
// const mask = "green";

var firstCar = "toyota";
var secondCar = "benz";
var thirdCar = "rollsroyce"
var cars = firstCar + " " + secondCar + " " + thirdCar;
console.log(cars);

const human = {
    name: "Emmanuel",
    age: 21,
    gender: "male",
};

let man = human.name + " " + human.age;
console.log(man);

let text = "Philemon " + "is " + "a " + "male";
console.log(text);

let text2 = "Annie " + "is " + "a " + "female";
console.log(text2);

const students = ["Annie", "Laetitia", "Deborah", "Peniel", "Philemon", "Raphael", "Onyeka",
    "John", "Moses", "Emmanuel", "Joseph"
];
students.push("Omale");
const resultString = students.join('\n');
document.getElementById("list").innerHTML = resultString;

let student = students[9];
console.log(student);


let length = students.length;
console.log(length);


let lesson = Math.round(4.6);
console.log(lesson);

let lesson1 = Math.round(4.4);
console.log(lesson1);

let lesson3 = Math.ceil(4.9);
let lesson4 = Math.ceil(4.2);
let lesson5 = Math.ceil(-4.2);
console.log(lesson3);
console.log(lesson4);
console.log(lesson5);

let lesson6 = Math.floor(4.9);
let lesson7 = Math.floor(4.4);
let lesson8 = Math.floor(-4.2);
console.log(lesson6);
console.log(lesson7);
console.log(lesson8);

let lesson9 = Math.trunc(4.9);
let lesson10 = Math.trunc(7.2);
let lesson11 = Math.trunc(-3.3);
console.log(lesson9);
console.log(lesson10);
console.log(lesson11);

let lesson12 = Math.sign(-6);
let lesson13 = Math.sign(0);
let lesson14 = Math.sign(6);
console.log(lesson12);
console.log(lesson13);
console.log(lesson14);

let lesson15 = Math.pow(2, 4);
let lesson16 = Math.sqrt(81);
let lesson17 = Math.abs(-4.7);
console.log(lesson15);
console.log(lesson16);
console.log(lesson17);

let lesson18 = Math.sin(90 * Math.PI / 100);
let lesson19 = Math.cos(0 * Math.PI / 100);
console.log(lesson18);
console.log(lesson19);

let test1 = Math.min(0, 150, 30, 20, -8, -200);
let test2 = Math.max(0, 150, 30, 20, -8, -200);
let test3 = Math.random();
console.log(test1);
console.log(test2);
console.log(test3);

let test4 = Math.log(5);
let test5 = Math.log2(8);
let test6 = Math.log10(10000);
console.log(test4);
console.log(test5);
console.log(test6);

const hour = new Date().getHours();
let greeting;

if (hour > 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
};
console.log(greeting);

let test = "";
let i = 1;

while (i < 10) {
    test += i;
    i++;
}

console.log(test);

if (hour < 10) {
    greeting = "Good Morning";
}
else if (hour < 20) {
    greeting = "Good Day";
} else {
    greeting = "Good Evening";
};
console.log(greeting);

let link;
if (Math.random() < 0.5) {
    link = "<a href='https://w3schools.com'>Visit W3Schools</a>";
} else {
    link = "<a href='https://wwf.org'> Visit WWF";
}
console.log(link);

let day;
switch (new Date().getDay()) {
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;
}

console.log("Today is " + day);

let remark;
switch (new Date().getDay()){
    case 8:
        remark = "Today is Saturday";
        break;
    case 0:
        remark = "Today is Sunday";
        break;
    default:
        remark = "Looking forward to the weekend";
}
console.log(remark);

let loop = "";
for ( let i = 0; i < 10; i++){
    loop += "\nThe number is " + i + "</br>";
};
console.log(loop);
document.getElementById("loop").innerHTML = loop;

let number = "";
let v = 0;
while (v <= 10) {
  number += "\nThe number is " + v + "<br>";
  v++;
}
document.getElementById("demo").innerHTML = number;
console.log(number);

function myFunction(a, b, c) {
    return (a *b *c);
}

console.log(myFunction(10,2,5));

console.log("step 1");
console.log("step 2");
console.log("step 3");

console.log("start")
setTimeout(() => console.log("Good Job"), 10000)
console.log("end");

fetch('https://api.adviceslip.com/advice')
    .then(response => {
        if (response.ok) {
            return response.json(); 
        } else {
            throw new Error('Network response was not ok'); 
        }
    })
    .then(data => console.log(data))
    .catch(error => console.error('There was a problem with the fetch operation:', error));

console.log();

async function getData() {
    try {
        const response = await fetch ('https://api.adviceslip.com/advice');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        } else {
            throw new Error('failed to fetch data');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

getData()

const myInfo = {
    Name: "GFG",
    Age: 22,
    Department: "Computer Science and Engineering",
    Year: "3rd"
};

const Obj = JSON.stringify(myInfo);
console.log(myInfo.Name);
console.log(myInfo.Age);
console.log(myInfo.Department);
console.log(myInfo.Year);
console.log(myInfo);