//In Typescript We can use Array interface to declare array

let id :Array<number>=[10,20,30,40];

console.log("Array Elements Are : ",id);

//================================================

// Union

let studentData : Array<Number|string>=[101, "Vijay", 102, "Nikam"];

console.log(studentData);

//=================================================

let devices:Array<string>=['mobile','monitor','Keyboard','mouse'];
console.log(devices);