/*
Data Abstraction
======================
It is process where we can hide internal structure of software
and provide only relevent features to User

What is Purpose?
=====================
information hiding(software internal things)

Real Time example
=====================
ATM
Google Map

How to implement Data Abstraction
===================================
1.Using Abstract class (Partial abstraction)
2.Using interface (100% abstraction)
What is Abstract class
========================
- Abstract class is  a class which can declare with abstract keyword
and it can have implemented method(method with body) and nonimplemented Method(method without body)

-Any method without body is abtract method so declare with abstract keyword

- As Abstract class is not fully implemented so Object is not possible to create 
for abstract class

- All abstract methods has to be implemented by child class

-using child class we can access properties of abstract class

-abstract class support partial abstraction
*/

abstract class emp_data
{
    show():void
    {
       console.log("This is abstract class implemented method..")
    }

    abstract display():void;// this is non-implement method
}

class em_data extends emp_data
{
    lis_data():void
    {
        console.log("This is child class method..")
    }

    override display(): void {
        console.log("This is non-implement methhod which is call by child class..")
    }
}


//Object
//Cannot create an instance of an abstract class.
//let p1:Page=new Page();

// Parent class ref parent class object invalid

// parent class ref child class obj

let ed:em_data = new em_data();

ed.display();  // overriden
ed.lis_data(); // individual
ed.show() // inherited

//=========================================================

let ed1:emp_data = new em_data();
ed1.display(); // overridden abstract method
ed1.show(); // inherited method