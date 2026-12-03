// Connected Nodes OOP Demo

// import { Ball } from "./ball.js";

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 15;
    this.maxRadius = 50;
    this.minRadius = 15;
    this.lineRadius = 8;
    this.xTime = random(0, 1000);
    this.yTime = random(0, 1000);
    this.deltaTime = 0.05;
    this.speed = 5;
    this.colour = color(random(255), random(255), random(255));
    this.reach = 200;
  }

  display() {
    noStroke();

    if (gameType === "balls") {
      fill(this.colour);
      circle(this.x, this.y, this.radius * 2);
    }
    else if (gameType === "lines") {
      fill(0);
      circle(this.x, this.y, this.lineRadius);
    }
  }

  update() {
    this.move();
    this.wrapAroundScreen();
    this.adjustSize();
  }

  move() {
    let dx = noise(this.xTime);
    let dy = noise(this.yTime);

    // Scale from 0-1 to movement speed
    dx = map(dx, 0, 1, -this.speed, this.speed);
    dy = map(dy, 0, 1, -this.speed, this.speed);

    this.x += dx;
    this.y += dy;

    // Move along the time axis
    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;
  }

  wrapAroundScreen() {
    if (this.x < 0) {
      this.x += width;
    }
    if (this.x > width) {
      this.x -= width;
    }
    if (this.y < 0) {
      this.y += height;
    }
    if (this.y > height) {
      this.y -= height;
    }
  }

  adjustSize() {
    let mouseDistance = dist (mouseX, mouseY, this.x, this.y);
    if (mouseDistance < this.reach) {
      let theSize = map(mouseDistance, 0, this.reach, this.maxRadius, this.minRadius);
      this.radius = theSize;
    }
    else {
      this.radius = this.minRadius;
    }
  }

  connectTo(nodes) {
    for (let otherNode of nodes) {
      if (this !== otherNode) {
        let distanceApart = dist(this.x, this.y, otherNode.x, otherNode.y);
        if (distanceApart < this.reach) {
          if (gameType === "balls") {
            stroke(this.colour);
          }
          else if (gameType === "lines") {
            stroke(0);
          }
          
          line(this.x, this.y, otherNode.x, otherNode.y);
        }
      }
    }
  }
}

let nodes = [];

// Choose "balls" or "lines"
let gameType = "balls";

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  // Move and draw all of the lines
  for (let node of nodes) {
    node.update();
    node.connectTo(nodes);
  }

  // Draw all of the circles
  for (let node of nodes) {
    node.display();
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);
  nodes.push(someBall);
}

function keyPressed() {
  if (key === "b" || key === "B") {
    gameType = "balls";
  }
  else if (key === "l" || key === "L") {
    gameType = "lines";
  }
}