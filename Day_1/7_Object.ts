
//readonly
//In typescript if you want your key or any object/element as constant then use readonly keyword

/*
type Keyword: type alise
------------------------
-To create custom type of object where we can create first prototype and based
on prototype we can create similar objects
*/

// Javascript

let user =
{
    name:"Vijay",
    surname: "Nikam",
    Mobile_Number : 77764852
}

console.log(user);

//=======================================================================

//typescript

let emp:{name:string, id:number}=
{
      name:"Radha",
      id:102
}

console.log(emp)
emp.name="Ajay";
console.log(emp)


//========================================================================

// Readonly

let std : {readonly id:number, name:string}=
{
    id:102,
    name:"Vijay"
}

console.log(std);
//std.id=103; //Cannot assign to 'id' because it is a read-only property.

//=========================================================================

/*
type Keyword: type alise
------------------------
-To create custom type of object where we can create first prototype and based
on prototype we can create similar objects
*/
/*
type Keyword: type alise
------------------------
-To create custom type of object where we can create first prototype and based
on prototype we can create similar objects
*/


type tg = {readonly id:number, name:string, mob:number};

let dat : tg =
{
   id:102,
   name:"vj",
   mob:55654
}
console.log(dat)

let dat1 : tg =
{
   id:101,
   name:"aj",
   mob:56986
}
console.log(dat1)