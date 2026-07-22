/*
touple type(typescript)
----------
A touple is fixed length of array used to declare static array
by default it is a fixed type of array and every position we 
can specify data type
*/

let personData:[string,number]=["Jay",8798098];
console.log(personData);
console.log(personData.length);//2
console.log(typeof personData);//Object

//=========================================================


let studentDat:[string,string,number,boolean,number]=['Abhiram','Pune',101,true,789709809];
console.log(studentDat);
console.log(studentDat.length);//5


//operations perform based on Js
studentDat.push("QA");
console.log(studentDat);
console.log(studentDat.length);//6
console.log(typeof studentDat)