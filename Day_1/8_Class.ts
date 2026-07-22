
//TYPESCRIPT CLASS

class fdata
{
    name:string;
    id:number;

    constructor(name:string,id:number)
    {
        this.name=name;
        this.id=id;
    }

    getdata():void
    {
        console.log(this.name);
        console.log(this.id)
        
    }

}

let dta = new fdata("vijay", 102);
dta.getdata();
dta.id=102;
dta.name="Ajay";
dta.getdata();

