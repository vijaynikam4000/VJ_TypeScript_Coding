//partial support
//prototype

//=======================================================================

function calculation(num1:number,num2:number):number;
function calculation(num1:string,num2:number):string;
function calculation(num1:number,num2:string):string;
function calculation(num1:boolean,num2:string):string;

function calculation(num1:any,num2:any):any
{
    return num1+num2;
}

console.log(calculation(true,"Hello"));
console.log(calculation(100,200));
console.log(calculation("hi",65765));
console.log(calculation(65765,"abcd"));
//console.log(calculation("Hi","hello")); same method call as per first

//=======================================================================

