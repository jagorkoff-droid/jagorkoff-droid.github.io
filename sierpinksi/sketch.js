// Sierpinski Triangle Attempt

let POINT_A;

let POINT_B;

let POINT_C;

const RADIUS = 0.5;

let points;

let startPoint;

async function setup() {
  createCanvas(windowWidth, windowHeight);

  // Points
  POINT_A = {
    x: width/2 - 388,
    y: height/2 + 224,
  };

  POINT_B = {
    x: width/2,
    y: height/2 - 448,
  };

  POINT_C = {
    x: width/2 + 388,
    y: height/2 + 224,
  };

  points = [POINT_A, POINT_B, POINT_C];

  startPoint = {
    x: width/2,
    y: height/2,
  };

  sierpinski();
}

function draw() {

}

function sierpinski() {
  for (let point of points) {
    fill(255);
    circle(point.x, point.y, RADIUS*2);
  }

  let choice = random(points);

  let midX = (startPoint.x + choice.x) / 2;
  let midY = (startPoint.y + choice.y) / 2;

  stroke(1);
  line(startPoint.x, startPoint.y, midX, midY);

  startPoint = {
    x: midX,
    y: midY,
  };

  sierpinski();
}
