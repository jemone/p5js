

function setup() {
  createCanvas(900, 600);
  background(0);
  angleMode(DEGREES);

}


function draw(){
  background(0);
  fill(255);
  translate(width/2, height/2);

  var period = 360; //time that need to complete one circle of motion
  var phase = 0;  
  var freq = 1;  // number of cycles during by period of time
  var amp = width/2;  // the height of the wave

  //var locX = sin(360* frameCount/period + phase) * amp;
  var locX = sin(frameCount * 6 * freq) * amp;

  ellipse(locX,0, 30,30);


}

