/*
AccessModifier
====================
This is usefull for access permissions
Ts support 3 type of access modifiers
1.public  2.private  3.protected

Note:
-----------
Even you dont specify any modifier to variable or method 
then it will be by default public 

                    same class      sub/child class       outside of class
        1.public       yes              yes                 yes
        2.private       yes             No                   No
        3.protected     yes             yes                 No

here private and protected data you can access only using public methods
so we need to follow encapsulation
*/

// Public

class test_room
{
    tid:number=200; // public
    private salary:number=25000;
    protected clgname:string="SKH";

    public show():void
    {
       console.log("This is public method...")
    }
    //========================================================================

    private display():void
    {
        console.log("This is private method...");
    }

    //========================================================================

    public Getsalary():number  //access private data by public method
    {
        return this.salary
        
    }

    //========================================================================

    protected monitor():void
    {
        console.log("This is protected method");
        
    }

    //========================================================================

    public getProtectedData():void  // access protected method by public method
    {
        console.log("Accountnumber: "+this.clgname);
        this.monitor();
        
    }


    //========================================================================

}

let t1:test_room=new test_room();
t1.show();
console.log(t1.tid);
//private data using public function
console.log(t1.Getsalary());
t1.getProtectedData();
//t1.monitor();
//t1.display();
//console.log(t1.clgname);


console.log("----------------");

//Protected datayou can call using child class

class Emp extends test_room
{

    getInfo():void
    {
    console.log("Hello ....employee");
    }

    //inside child class
    getEmpProtectedData()
    {
        let e2:Emp=new Emp();
        console.log(e2.clgname);
        e2.monitor();
        
        
    }

}

//object
let e1:Emp=new Emp();
e1.getInfo();
e1.getEmpProtectedData();
e1.show();