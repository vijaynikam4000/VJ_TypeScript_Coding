
import{student_d} from "./4_Encapsulation.js" 

// always remember import method 
// always return in JS format

let d:student_d=new student_d(102,"Vijay");

d.show();
d.setSalary(26500);  // By using setter and getter method we can set private 
                     // data and call it.
console.log(d.getSalary())

