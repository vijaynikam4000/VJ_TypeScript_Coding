

function getTrainerName():Promise<string>
{
    return Promise.resolve("Priyanka");
}

function getId():Promise<number>
{
    return Promise.resolve(123455);

}

function getStatus():Promise<boolean>
{
    return Promise.resolve(true);
}


//handle it 

async function testTrainer()
{
    let name:string=await getTrainerName();
    console.log(name);
    
}

testTrainer();

//===================================================================

//Playwright example

function click(webElement:string):Promise<void>
{
console.log("Click on: "+webElement);
return Promise.resolve();

}

//utility 
async function doClick(element:string)
{
await click(element);
}

//call
doClick("Login Button");
doClick("Hyper link");