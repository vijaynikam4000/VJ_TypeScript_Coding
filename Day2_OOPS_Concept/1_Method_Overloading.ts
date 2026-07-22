

//======================================================================

/*
Method Overloading/function overloading
-----------------------------------------
Method can be overloaded only when method has same name and declare multiple
time with different signature in same class

Signature
------------
1.number of paremeters
2.different types of parameters
3.changed order of paremeters

Method overloading not supported in Js and Ts

solution:
we can partially achieve it using prototype of function

*/

class test
{
     login():void
     {
        console.log("This is login method....");
     }

    //  login(un:string, pass:number):void   
    //  {
    //      console.log("This is duplicate method with parameter...");
    //  }

}

//=================================================================

function test1()
{
    console.log("This is the test1 function for overloading...");
}
test1();

// function test1(name:string)
// {
//    console.log("This is test1 duplicate function...");
// }

//==================================================================



