/*
function testdata()
{
    console.log("This us default function")
}

let testd=function()
{
    console.log("This Anounmous function")
}

let tese=()=>
{
    console.log("This is Arrow Function..")
}
*/

function testd(name:string)
{
    return name;
}
let h=testd("Vijay");
console.log("Name is : ",h)

//============================================

function fdt():void
{
    console.log("this is not return type function...");
}
fdt();

//functions with promises

function mydata():Promise<string>
{
    return new Promise((resolve,reject)=>{
    setTimeout(() => {
    resolve("expected data found!");
    },2000);

    })
}

let status1=mydata();
console.log(status1);


//way1: older way
mydata().then((res)=>{
console.log(res);

})

//=======================================================

//way2: modern syntax: create async function and use await

async function test()
{
    let status=await mydata();
    console.log(status);
    
}

//call
test();

//========================================================