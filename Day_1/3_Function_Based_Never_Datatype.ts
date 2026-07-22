/*
5. function based: never type
--------------------------------------
never means the function will never complete or execute normally
Scenario: function which throws error
        function which executes infinite time


        When to use it:
        -------------------
        To design any function which always throw error as per scenario
        then declare function with never as return type

        Error is predefined class in Js/ts
*/

//dev/qa/prod/stage

function throwsEnvError(envName:string):never
{
    throw new Error("Invalid Enviornment: "+envName);

}

//throwsEnvError("UAT");
// //design function for webelement and 
// throw error that element not found

//====================================================

function throwLocatorError(element:string):never
{
  throw new Error("This is invalid..."+element)
  

}

//call
throwLocatorError("Forgotton Password Link");