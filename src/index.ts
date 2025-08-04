let fullName: [string,string];
type Employee ={fullName:[string,string],age:number,department:string,skills:string[],isActive:boolean}
let employee1: Employee ={fullName: ["John","Doe"],age:30,department:"Engineering",skills:["Javascript","Python","C++"],isActive:true}
let employee2 : Employee ={fullName: ["Jane","Smith"],age:25,department:"Marketing",skills:["SEO","Social Media","Content creation"],isActive:false}

function employeeInfo(emp:Employee){
   console.log(`---Employee Details---`);
   console.log(`Name: ${emp.fullName}`);
   console.log(`Age: ${emp.age}`);
   console.log(`Department: ${emp.department}`);
   console.log(`Skills: ${emp.skills}`);
   if(emp.isActive==true){
     console.log(`Active: Yes`);
   }
   else{
        console.log(`Active: No`);
   }
   console.log(`---------------------------`);

}
employeeInfo(employee1)
employeeInfo(employee2)