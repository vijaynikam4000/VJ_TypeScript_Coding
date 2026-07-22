/*
DataTypes= all primitive Js types +Extra types
boolean
number
string
undefined
null
bigInt
symbol

*/

//variable + Datatypes Declaration

//number
let age:number=26;
console.log(age);
console.log(typeof age);//number



//boolean
let getStatus:boolean=true;
console.log(getStatus);
console.log(typeof getStatus);//boolean

//==========================================

//string
let fname:string="Jay";
console.log(fname);
console.log(typeof fname);//string
//==========================================

//null type 
let marks:null=null;
console.log(marks);
console.log(typeof marks);//object
//==========================================

//undefined
let dat;
console.log(dat);//undefined
console.log(typeof dat);//undefined

//==========================================
//new data types in typescript
//1.any type : any type of data we can add

let testValue:any;

testValue=100;
testValue='Automation';
testValue=true;

console.log(testValue);//true
console.log(typeof testValue);//boolean

//==========================================

//2.unknown type: not known
//there is no difference between any and unknown

let value : unknown;

value = 100;
value = "Vijay";
value = 205.20;
console.log(value)

//==========================================

//3.union type |(pipe)
//Union data type allows a vriable to store more than one type

let postalCode:number|string;

postalCode=411047;
postalCode="411047";
postalCode='ABC567';
console.log(postalCode);

//==========================================

//function based data types
//4.void : it is return type for function and when function is void type
//means function doen not return anything

function testInfo(num1:number, num2:number):number
{
    return num1+num2;
}
let result:number=testInfo(10,20);
console.log("Addition is : "+result)

//==========================================

function empl_Data():void
{
   console.log("This no return type value...");
}
empl_Data();

//==========================================

function getName(name:string):string
{
    return name;
}
//call
console.log(getName("Parag"));

//==========================================
