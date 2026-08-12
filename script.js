//1. Variables – Student Details
//Create variables for studentName, age, course, and mark.
//Use let, const, and var at least once.
//Print all details using console.log().

let studentName = "Akhil";
const age = 22;
var course = "JavaScript";
let mark = 85;
console.log("student name:", studentName);
console.log("Age:", age);
console.log("Course:", course);
console.log("Mark:", mark);



//2. User Input
//Use prompt() to get:
//Name
//Age
//Display the name in the console.
//Display the age using alert().


let name = prompt("Enter your name:");
let userage = prompt("Enter your age:");

console.log("Name:", name);

console.log("Age: " + userage);




//3. Data Types
//Create one variable for each:
//String
//Number
//Boolean
//Undefinedlet name = prompt("Enter your name:");
//null
//Print the value and its typeof.


let name1 = "Akhil";

let age1 = 22;

let isStudent = true;

let course1;

let value = null;

console.log(name, typeof name1);
console.log(age, typeof age1);
console.log(isStudent, typeof isStudent);
console.log(course, typeof course1);
console.log(value, typeof value);




//4. Array – Shopping List
//Create an array containing 6 products:
//"Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"
//Print:
//First product
//Third product
//Last product
//Complete array


let shoppingList = ["Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"];

console.log(shoppingList[0]);


console.log(shoppingList[2]);


console.log(shoppingList[5]);

console.log(shoppingList);


//5. Object – Employee Details
//Create an object containing:
//name
//age
//role
//salary
//Print each property separately.

let employee = {
    name: "Akhil",
    age: 22,
    role: "Developer",
    salary: 30000
};

console.log(employee.name);
console.log(employee.age);
console.log(employee.role);
console.log(employee.salary);



//6. Arithmetic Operator – Bill Calculator
//Given:
//Product price = 500
//Quantity = 3
//Calculate and print:
//Total price
//Discount of ₹100
//Final amount
//Use +, -, *, and /.

let price = 500;

let quantity = 3;

let totalprice = price * quantity;

let discount = 100;

let finalamount = totalprice - discount;

console.log("totalprice:" , totalprice);
console.log("discount:" , discount);
console.log("finalamount:" , finalamount);



//7. Comparison Operators
//Write console.log() statements to check:
//25 > 20
//15 < 10
//50 == "50"
//50 === "50"
//100 != "100"
//100 !== "100"
//Print the results.


console.log(25 > 20);
console.log(15 < 10);
console.log(50 == "50");
console.log(50 === "50");
console.log(100 != "100");
console.log(100 !== "100");




//8. Logical Operators
//Find the output of these without running them first:
//console.log(10 > 5 && 20 > 15 || 5 > 10);

//console.log(10 < 5 || 20 >= 20 && 5 == "5");

//console.log(15 === "15" || 10 > 5 && 8 < 3);

//console.log(20 >= 20 && 5 !== "5" || 10 < 5);

//console.log(25 < 20 || 30 == "30" && 10 >= 10);



//output : true , true , false , true , true




//9. Ternary Operator – Login
//let passwordCorrect = true;
//Using a ternary operator, print:
//"Login successful"
//if true, otherwise:
//"Invalid password"


let passwordcorrect = true ;

console.log(passwordcorrect ? "login successful" : "invalid password");





//10. Type Casting – Marks
//You have:
//let mark1 = "80";
//let mark2 = "70";
//Convert both values into numbers and calculate the total.
//Expected:
//150



let mark1 = "80";
let mark2 = "70";

let total = Number(mark1) + Number(mark2);

console.log(total);








//11. Voting Eligibility
//Create:
//let age = 20;
//Using if...else, print:
//"You can vote"
//if age is 18 or above; otherwise:
//"You cannot vote"


let age = 20;

if (age >= 18) {
    console.log("You can vote");
} else {
    console.log("You cannot vote");
}


//12. Student Grade
//Create a mark variable.
//Using if...else if...else:
//90–100 → A Grade
//75–89 → B Grade
//50–74 → C Grade
//Below 50 → Fail
//Above 100 or below 0 → Invalid Mark


let mark = 85;

if (mark > 100 || mark < 0) {
    console.log("Invalid Mark");
} else if (mark >= 90) {
    console.log("A Grade");
} else if (mark >= 75) {
    console.log("B Grade");
} else if (mark >= 50) {
    console.log("C Grade");
} else {
    console.log("Fail");
}


//13. Time Greeting
//Create:
//let time = 15;
//Using if...else if, display:
//1–6 → Early Morning
//7–12 → Good Morning
//13–15 → Good Afternoon
//16–19 → Good Evening
//20–24 → Good Night
//Otherwise → Invalid Time
//This directly follows the time-condition practice in your code.



let time = 15;

if (time >= 1 && time <= 6) {
    console.log("Early Morning");
} else if (time >= 7 && time <= 12) {
    console.log("Good Morning");
} else if (time >= 13 && time <= 15) {
    console.log("Good Afternoon");
} else if (time >= 16 && time <= 19) {
    console.log("Good Evening");
} else if (time >= 20 && time <= 24) {
    console.log("Good Night");
} else {
    console.log("Invalid Time");
}


//14. Nested If – Job Eligibility
//Take:
//age
//height
//weight
//A candidate is eligible only if:
//Age ≥ 21
//Height ≥ 170 cm
//Weight ≥ 70 kg
//Use nested if statements and display the appropriate reason if the candidate is not eligible. This is based on the nested-if pattern in your code.



// 14. Nested If – Job Eligibility

let age = Number(prompt("Enter your age:"));
let height = Number(prompt("Enter your height in cm:"));
let weight = Number(prompt("Enter your weight in kg:"));

if (age >= 21) {
    if (height >= 170) {
        if (weight >= 70) {
            console.log("Candidate is eligible");
        } else {
            console.log("Not eligible: Weight must be 70 kg or above");
        }
    } else {
        console.log("Not eligible: Height must be 170 cm or above");
    }
} else {
    console.log("Not eligible: Age must be 21 or above");
}




//15. Switch – Traffic Light
//Create:
//let trafficLight = "green";
//Using switch, display:
//red → "Stop the vehicle"
//yellow → "Get ready"
//green → "Go"
//Anything else → "Invalid traffic light"


// 15. Switch – Traffic Light

let trafficLight = "green";

switch (trafficLight) {
    case "red":
        console.log("Stop the vehicle");
        break;

    case "yellow":
        console.log("Get ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid traffic light");
}