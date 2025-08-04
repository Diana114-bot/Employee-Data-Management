"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let fullName;
let employee1 = { fullName: ["John", "Doe"], age: 30, department: "Engineering", skills: ["Javascript", "Python", "C++"], isActive: true };
let employee2 = { fullName: ["Jane", "Smith"], age: 25, department: "Marketing", skills: ["SEO", "Social Media", "Content creation"], isActive: false };
function employeeInfo(emp) {
    console.log(`---Employee Details---`);
    console.log(`Name: ${emp.fullName}`);
    console.log(`Age: ${emp.age}`);
    console.log(`Department: ${emp.department}`);
    console.log(`Skills: ${emp.skills}`);
    if (emp.isActive == true) {
        console.log(`Active: Yes`);
    }
    else {
        console.log(`Active: No`);
    }
    console.log(`---------------------------`);
}
employeeInfo(employee1);
employeeInfo(employee2);
//# sourceMappingURL=index.js.map