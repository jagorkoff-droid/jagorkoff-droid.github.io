// Ball OOP Demo

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(15, 40);
    this.r = random(60, 140);
    this.g = random(0, 70);
    this.b = random(180, 255);
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius * 2);
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x > width + this.radius) {
      this.x = - this.radius;
    }
    if (this.x < 0 - this.radius) {
      this.x = width + this.radius;
    }
    if (this.y > height + this.radius) {
      this.y = - this.radius;
    }
    if (this.y < 0 - this.radius) {
      this.y= height + this.radius;
    }
  }

  bounceOff(otherBall) {
    let radiiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);

    if (radiiSum > distanceApart) {
      // Collide

      let tempDX = this.dx;
      let tempDY = this.dy;

      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempDX;
      otherBall.dy = tempDY;
    }
  }
}

let balls = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(18, 20, 30);

  processBall();
}

function mousePressed() {
  let newBall = new Ball(mouseX, mouseY);

  balls.push(newBall);
}

function processBall() {
  for (let ball of balls) {
    ball.update();

    for (let otherBall of balls) {
      if (ball !== otherBall) {
        ball.bounceOff(otherBall);
      }
    }

    ball.display();
  }
}
