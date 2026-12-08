// OOP Inheritance Demo

class Vehicle {
  constructor(type, name) {
    this.type = type;
    this.name = name;
  }

  getType() {
    return this.type;
  }

  getName() {
    return this.name;
  }
}

class Car extends Vehicle {
  constructor(name) {
    super("car", name);
  }

  // Use to override super's getName()
  getName() {
    return "This is a car called a " + super.getName();
  }
}

let myCar;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  myCar = new Car("Tourbillon");

  console.log(myCar.getType());
  console.log(myCar.getName());
}

function draw() {
  background(220);
}
