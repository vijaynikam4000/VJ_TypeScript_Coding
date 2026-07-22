

interface WHO
{
    covid19Test():void;
}

interface IMA extends WHO
{
    physio():void;
    cardio():void;
}

interface USMA extends WHO
{

    dental():void;
}
//Multiple inheritnace in ts
class NobelHs implements IMA,USMA
{
    covid19Test(): void {
        
        console.log("NobelHs.....covid19Test()");
    }
    dental(): void {
        console.log("NobelHs.....dental()");
    }
    physio(): void {
        
        console.log("NobelHs.....physio()");
        
    }
    cardio(): void {
         console.log("NobelHs.....cardio()");

    }
    medical():void{
        console.log("NobelHs.....medical()");
        
    }
}

//test 
//parent class ref and parent class object: Invalid
//let i1:IMA=new IMA();//Interface object is not possible

//child class ref and child class object

let h1:NobelHs=new NobelHs();
h1.medical();//individual
h1.cardio();//abstract inherited method
h1.physio();//abstract inherited method
h1.dental();//abstract inherited method
h1.covid19Test();

console.log("---------------");

//parent ref and child class object"parent"

let i1:IMA=new NobelHs();
i1.cardio();
i1.physio();
i1.covid19Test();

let u1:USMA=new NobelHs();
u1.dental();
u1.covid19Test();