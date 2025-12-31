function Car(brand,price){
    this.brand=brand;
    this.price=price;
}

let myCar = new Car("Toyota" , "Mercedece");
//console.log(myCar);

let newCar = new Car("Tata" , "Safari");
//console.log(newCar);

function CarModel(model){
    this.model=model;
    this.describe = function(){
        return `this is ${this.model}`
    }
}

let models = new CarModel("RollesRoyece");
//console.log(models.describe());

function Animal(species){
    this.species=species
}

Animal.prototype.sound=function(){
    return `${this.species} makes sound`
}

let animal = new Animal("dogs");
// console.log(animal.sound());

function drink(name){
    if(!new.target){
        throw new Error("objects must be called with the new keyword");
    }
    this.name=name;
}

let Drink = new drink("coldecoffee");
console.log(Drink);

let newdrink = drink("chocolateshake");
console.log(newdrink);
 