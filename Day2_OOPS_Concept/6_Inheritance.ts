

//======================================================================

/*
 use one class property and methods by other class using extends keyword

 type : 

 1. single level
 2. multilevel 
 3. heirchical level
 4. multiple level
 5. habrid 
*/

//========================================================================

// Single Level

class A
{
    show():void
    {
        console.log("This is class A method...");
    }
}

class B extends A
{
     display():void
     {
        console.log("This is class B method...");
     }
}

// parent class ref and parent class object--> return only parent class property
let a1:A = new A(); 
a1.show();

// child class ref and child class object--> return both parent & child class property

let a2:B = new B();
a2.show();
a2.display();

//========================================================================================

// multi Level inheritance

class b1 
{
    pune_university():void
    {
        console.log("This is parent b1 class....");
    }
}

class b2 extends b1
{
    clg():void
    {
       console.log("This is child of b1 method....");
    }
}

class b3 extends b2
{
    skh():void
    {
       console.log("This is child of b2 method...")
    }
}

let u:b1 = new b1();

u.pune_university();

console.log("******************************");

let y:b2 = new b2();
y.pune_university();
y.clg();

console.log("******************************");

let z:b3 = new b3();
z.pune_university();
z.clg();
z.skh();

//========================================================================

// Heirarchical inheitance

class C1
{
    RBI():void
    {
        console.log("This is parent class method...")
    }
}

class C2 extends C1
{
    SBI():void
    {
        console.log("This is child class method of parent c1...")
    }
}

class C3 extends C1
{
    HDFC():void
    {
        console.log("This is child class method of parent c1...")
    }
}

let bank1:C1= new C1();
bank1.RBI();

console.log("******************************");

let bank2:C2 = new C2();
bank2.SBI();
bank2.RBI();

console.log("******************************");

let bank3:C3 = new C3();
bank3.RBI();
bank3.HDFC();

