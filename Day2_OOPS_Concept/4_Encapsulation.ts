
/*
Encpsulation= private data + public methods
Wrapping the data and function together.
*/

export class student_d
{
    eid:number;
    ename:string;
    private esal:number=2000;

    constructor(id:number, name:string)
    {
        this.eid=id;
        this.ename=name
    }

    show():void
    {
        console.log("Eid is : ",this.eid);
        console.log("Name is : ",this.ename);
        this.esal;    /// we can user private data within class
        console.log(this.esal)  
    }

//Setter and getter

setSalary(salary:number):void
{
  this.esal=salary;
}
  
getSalary():number
{
  return this.esal;
}

}



