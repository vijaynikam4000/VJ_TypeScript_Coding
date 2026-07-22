/*

Run time polimorphism acheive by inheritance

achieve by same method name and properties of parent class in child class

*/

// Parent class
class Animal {
  makeSound(): void {
    console.log("Animal makes a sound");
  }
}

// Child class 1
class Dog extends Animal {
  override makeSound(): void {
    console.log("Dog barks");
  }
}

// Child class 2
class Cat extends Animal {
  override makeSound(): void {
    console.log("Cat meows");
  }
}

// Runtime Polymorphism
let animal: Animal;

animal = new Dog();
animal.makeSound(); // Output: Dog barks

animal = new Cat();
animal.makeSound(); // Output: Cat meows

//========================================================================
class T1

{

    add(num1:number, num2:number):number
    {
       return num1 + num2;
    }

}

class T2 extends T1
{
    disply():void
    {
        console.log("This is T2 class method...");
    }

    override add(num1:number,num2:number):number
    {
       return num1+num2;
    }


}

let b:T1=new T2();
b.add(20,30)
console.log(b.add(20,30));


let x:T2=new T2();

x.disply();
x.add(30,32.5)
console.log(x.add(30,32.5));