/*
Array is dynamic object 

Is it possible to create static type of array?
--------------------------------------
In typescript we use touple type array which is represented
as static array
*/

//Javascript array
let arr = [10,20,30,40];
console.log(arr);
console.log(typeof arr);

//==================================================

//typescript: arraytype[]

let arr1:any[]=[10, "vijay", 20, 30];

console.log(arr1);

//==================================================

let arr2:number[]=[10,20,30,40];
console.log(arr2);

//===============================================

let arr3:string[]=["vijay", "Nikam"];
console.log(arr3)
console.log("Name of arr3 is : "+arr3[1]);
console.log(arr3.length);
console.log(arr3[-3])//undefined

arr3.push("Nashik");
console.log(arr3)

arr3.splice(1,1,"Pune");
console.log(arr3)

let att:string[]=arr3.slice(1,2);
console.log(att)

//=================================================

