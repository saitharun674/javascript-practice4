// LEVEL 1 - VARIABLES AND OPERATORS



// SALARY CALCULATOR

let salary = 30000;
let bonus = 5000;
let tax = 2000;
 
let finalSalary = salary + bonus - tax;
 
console.log("Final Salary:", finalSalary);

// PREDICT THE OUTPUT
 
let a = 10;
let b = a++;
let c = ++a;
 
console.log(a);
console.log(b);
console.log(c);
 
// LOGICAL OPERATORS


console.log(10 > 5 && 20 < 10 || 5 === "5"); 

        //    (T && F || F =  F || F = F )
 
console.log(10 < 5 || 20 >= 20 && 5 == "5");

        //    (F  || T  && T = T && T = T )

 
console.log(!(10 > 5));

        //     (!(T)) = F 




// LEVEL 2 - CONDITIONS 



// ATM WITHDRAWAL



let balance = 10000;
let withdrawal = 2500;
 
if (withdrawal <= 0) {
    console.log("Error: Withdrawal must be greater than 0");
} else if (withdrawal > balance) {
    console.log("Error: Insufficient balance");
} else if (withdrawal % 100 !== 0) {
    console.log("Error: Withdrawal must be a multiple of 100");
} else {
    balance = balance - withdrawal;
    console.log("Withdrawal successful");
    console.log("Remaining balance:", balance);
}
 


// STUDENT GRADE


let mark = 78;
 
if (mark >= 90 && mark <= 100) {
    console.log("Grade: A");
} else if (mark >= 80 && mark <= 89) {
    console.log("Grade: B");
} else if (mark >= 70 && mark <= 79) {
    console.log("Grade: C");
} else if (mark >= 60 && mark <= 69) {
    console.log("Grade: D");
} else if (mark >= 0 && mark < 60) {
    console.log("Fail");
} else {
    console.log("Invalid mark");
}


// NESTED LOGIN

 
let username = "admin";
let password = "1234";
let otp = 5555;
 
if (username === "admin") {
    
    if (password === "1234") {
        
        if (otp === 5555) {
            console.log("Login successful");
        } else {
            console.log("Invalid OTP");
        }
        
    } else {
        console.log("Invalid password");
    }
    
} else {
    console.log("Invalid username");

}
 


// LEVEL 3 - LOOPS 


// NUMBER PATTERNS 


for (let i = 1; i <= 10; i++) {
    console.log(i);
}
 


// MULTIPLICATION TABLE


let num = 7;
 
for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
 

// REVERSE COUNTDOWN


let i = 10;
 
while (i >= 0) {
    console.log(i);
    i--;
}
 

// OTP SYSTEM


let correctOTP = 9347;
let attempts = 0;
let verified = false;
 
while (attempts < 3) {
    let otp = Number(prompt("Enter OTP:"));
 
    if (otp === correctOTP) {
        console.log("OTP verified");
        verified = true;
        break;
    } else {
        attempts++;
        console.log("Invalid OTP");
    }
}
 
if (!verified) {
    console.log("Account blocked");
}
 
 

// LEVEL 4 - ARRAYS AND OBJECTS


// ARRAYS 

let fruits = ["apple", "banana", "orange", "grapes", "mango"];
 

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
 

console.log("First fruit:", fruits[0]);
 

console.log("Last fruit:", fruits[fruits.length - 1]);




// OBJECTS 
 
let employee = {
    name: "Tharun",
    empId: "STK-26-4544",
    role: "Developer",
    salary: 45000
};
 
for (let key in employee) {
    console.log(key + " : " + employee[key]);
}


// LEVEL 5 - FUNCTIONS


// CALCULATOR FUNCTION

function calculator(a, b, operator) {
 
    if (operator === "+") {
        return a + b;
    } else if (operator === "-") {
        return a - b;
    } else if (operator === "*") {
        return a * b;
    } else if (operator === "/") {
        return a / b;
    } else if (operator === "%") {
        return a % b;
    } else {
        return "Invalid operator";
    }
}
 
console.log(calculator(20, 5, "+"));
console.log(calculator(20, 5, "-"));
console.log(calculator(20, 5, "*"));
console.log(calculator(20, 5, "/"));
console.log(calculator(20, 5, "%"));



// EMPLOYEE SALARY

 
function salaryDetails(salary, bonus) {
    return salary + bonus;
}
 
console.log(salaryDetails(40000, 5000));


// FUNCTION WITH DEFAULT PARAMETER

 
function employee1(name, role = "Trainee") {
    console.log("Name:", name);
    console.log("Role:", role);
}
 
employee1("Arun");
employee1("Kamal", "Developer");





// TASK 6 - ADVANCED FUNCTIONS 




// CALLBACK TASK. 



function calculate(a, b, callback) {
    let result = a + b;
    callback(result);
}
 
function add(result) {
    console.log("Addition:", result);
}
 
function sub(result) {
    console.log("Subtraction:", result);
}
 
function mul(result) {
    console.log("Multiplication:", result);
}
 
calculate(10, 5, add);
calculate(10, 5, sub);
calculate(10, 5, mul);


// GENERATOR TASK 

 
function calculate(a, b, callback) {
    let result = callback(a, b);
    console.log("Result:", result);
}
 
function add(a, b) {
    return a + b;
}
 
function sub(a, b) {
    return a - b;
}
 
function mul(a, b) {
    return a * b;
}
 
calculate(10, 5, add);
calculate(10, 5, sub);
calculate(10, 5, mul);



// TASK 7 - SPREAD / REST / DESTRUCTING


// SPREAD OPERATOR

let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node", "Express", "MongoDB"];
 
let fullStack = [...frontend, ...backend];
 
console.log(fullStack);



// ARRAY DESTRUCTIING
 
let student = ["Arun", "ECE", 8.5, "Developer"];
 
let [name, department, cgpa, role] = student;
 
console.log("Name:", name);
console.log("Department:", department);
console.log("CGPA:", cgpa);
console.log("Role:", role);
 
let company = {
    name: "Stackly",
    employee: {
        name: "Arun",
        role1: "Developer",
        salary1: 50000
    }
};
 
let {
    employee: {
        name: employeeName,
        role1,
        salary1,
    }
} = company;
 
console.log("Employee Name:", employeeName);
console.log("Role1:", role1);
console.log("Salary1:", salary1);



// MINI PROJECT 


let students = [
    {
        name: "Arun",
        department: "ECE",
        mark: 85
    },
    {
        name: "Kamal",
        department: "CSE",
        mark: 72
    },
    {
        name: "Livin",
        department: "ECE",
        mark: 92
    }
];
 
 
// 1. Print All Students
function displayStudents() {
    console.log("----- All Students -----");
 
    for (let student of students) {
        let { name, department, mark } = student;
 
        console.log(
            "Name:", name,
            "| Department:", department,
            "| Mark:", mark
        );
    }
}
 
 
// 2. Print Only ECE Students
function displayECEStudents() {
    console.log("----- ECE Students -----");
 
    for (let student of students) {
        let { name, department, mark } = student;
 
        if (department === "ECE") {
            console.log(
                "Name:", name,
                "| Mark:", mark
            );
        }
    }
}
 
 
// 3. Find Students Who Scored Above 80
function studentsAbove80() {
    console.log("----- Students Above 80 -----");
 
    for (let student of students) {
        let { name, mark } = student;
 
        if (mark > 80) {
            console.log(name, ":", mark);
        }
    }
}
 
 
// 4. Calculate Total Marks
function calculateTotal() {
    let total = 0;
 
    for (let student of students) {
        let { mark } = student;
        total = total + mark;
    }
 
    return total;
}
 
 
// 5. Calculate Average
function calculateAverage() {
    let total = calculateTotal();
    return total / students.length;
}
 
 
// 6. Display Highest Mark
function displayHighest() {
    let highest = students[0].mark;
 
    for (let student of students) {
        let { mark } = student;
 
        if (mark > highest) {
            highest = mark;
        }
    }
 
    console.log("Highest Mark:", highest);
}
 
 
// 7. Display Lowest Mark
function displayLowest() {
    let lowest = students[0].mark;
 
    for (let student of students) {
        let { mark } = student;
 
        if (mark < lowest) {
            lowest = mark;
        }
    }
 
    console.log("Lowest Mark:", lowest);
}
 
 
// Calling the functions
 
displayStudents();
 
displayECEStudents();
 
studentsAbove80();
 
console.log("Total Marks:", calculateTotal());
 
console.log("Average:", calculateAverage());
 
displayHighest();
 
displayLowest();
 
 
 
 
 