

function setup() {
  createCanvas(500, 500);
  background(0);
  angleMode(DEGREES);

}

function draw(){
   // background(0);
    translate(width/2, height/2);

    noStroke();
    fill(255);

    var radius = frameCount/10;
    var theta = frameCount;

    var x = cos(theta)*radius;
    var y = sin(theta)*radius;

    ellipse(x,y,15,15);

}

