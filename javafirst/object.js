// object-oriented programming
class Person {
  //class metheds
    constructor(Id,name, age) {
        this.Id = Id;
        this.name = name;
        this.age = age;
    }
  getId() {
        console.log("ID is: " + this.Id);
        return this.Id;
    }
    getName() {
        console.log("Name is: " + this.name);
        return this.name;
    }
    getAge() {
        console.log("Age is: "  + this.age);
        return this.age;    
    }
}
let person1 = new Person("101", "Alice", 30);
let person2 = new Person("102", "Bob", 25);
person1.getId();
person1.getName();
person1.getAge();
person2.getId();
person2.getName();
person2.getAge();


class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
   get mileage() {
        return this._mileage;
    }
    set mileage(value) {
        if (value > 0) {
            this._mileage = value;
        } else {
            console.log("Mileage must be a positive number.");
        }
    }
    drive(distance) {
        if (typeof distance === "number" && distance > 0) {
            this._mileage += distance;
        } else {
            console.log("Distance must be a positive number.");
        }
    }
}
let car1 = new Car("Toyota", "Camry", 2020);
car1.mileage = 15000;
car1.drive(500);
console.log(`Car Mileage: ${car1.mileage} miles`);
