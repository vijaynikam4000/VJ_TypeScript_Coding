
/*
What is Interface(100%) == (fully abstraction)
========================
- Interface is special class which can have  by default all
the methods are public and abstract

-Interface object is not possible to create

- Interface methods implemented by child class

- Interface can help to implement Multiple inheritance and hybrid inheritance

In typescript we use interface at object level and class level
---------------------------------------
Object level interface which act like prototype

Class level interface is not prototype

What is difference bwteen type alises and interface?
---------------------------------------------------
type alises can have only keys type
interface can have keys and method type as well

*/

//Object literal  Level

//Type Alise

let empl_dat :{id:Number}=
{
    id:100
}

console.log(empl_dat);

console.log("********************************");
//====================================================================

// interface -- Object level

interface userType{
    name:string,
    id:number,
    city:string,

    coding():void,
    testing():void
}

let us:userType={
    name:"Jay",
    id:1919,
    city:"pune",

    coding():void{
        console.log("this is coding...");
        
    },

    testing():void{
        console.log("this i stesting...");
        
    }

}

console.log(us);
us.coding();
us.testing();

console.log("-----------------------");
