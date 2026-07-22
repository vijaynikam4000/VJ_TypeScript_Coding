/*
In Js and Ts we have Error Interface

Error will occur becuase of some wrong code/unwanted syntax and it 
will interrupt the flow of execution

Just to maintain normal flow of the execution errorhandling is needed

In Ts
===========
1.try and catch block
2.finally block


finally block
-----------------
in this block we always maintain special code 
which will execute with or without error

-we can add it with try-finally

*/


//Throw the error

function div(num1:number,num2:number):number
{
    if(num2===0)
    {
        throw new Error("Cannot divide by 0");
    }
    else{
        
        return num1/num2;
    }

}

console.log(div(10,2));

//console.log(div(10,0));


console.log("---done---------------");

//How to handle error

let req:{name:string}={
    "name":"Pankaj"
}

function parsing()
{
    try{
   
    //json to js object
    let jsData=JSON.parse("req");//not valid json
    console.log(jsData);
    }catch(error)
    {
        console.log("Provide valid json");
        
    }
    
}

parsing();


console.log("-------------------");


function division(num1:number,num2:number):number
{
    try{
        if(num2===0)
    {
        throw new Error("Cannot divide by 0");
    }
    else{
        
        return num1/num2;
    }
}
catch(error)
{
console.log("Please provide any other number than 0");
return num2;
}

}

console.log(division(10,2));//5
console.log(division(10,0));//error handling message

console.log("------------------");


function testBrowser(bname:string)
{
    try{
        if(bname==="chrome")
    {
        console.log("Valid browser: "+bname);
        
    }else{
        throw new Error("Invalid browser: "+bname);
    }

}catch(error)
{
    console.log("Please provide right browser name!");
    
}
finally{
    console.log("Finally block is executing....");
   }
}
testBrowser("chrome");
testBrowser("safari")