num = 20;
let pic1
let x = 20;
let y = 350;
let speed = 2;

function preload(){
  pic1=loadImage("cow.png")
}

function setup() {
  createCanvas(500, 500);
  angleMode(DEGREES);
}

function draw() {
  background(220);
  let c = color(232, 229, 139);
  
  push();
  for(let i= 0; i <num; i++){
    if(i != 0){
    rotate(90/num);
    }
    c = color(255- 255/num*i,255- 255/num*i,255);
    fill(c);
    rect(0,0,1000,200);

    
    // rect(0,0,1000,200);
    // fill(102, 177, 212)
    // stroke(232, 229, 139)
    // strokeWeight(10)
  }
  pop();
  
  noStroke();
  fill(247, 155, 17);
  circle(100,100, 145);
  
  fill(252, 242, 172);
  circle(100, 100, 125);
  noStroke();
  
fill(125, 168, 103);
  noStroke();
ellipse(150, 500, 340, 230);
  ellipse(450, 500, 440, 400);
  
  drawHouse(230, 230, 200, 200);
  //define function and establish constant variables

  
  
  image(pic1, x, y, 100, 100);
  
x += speed
  if (x > width - 100 || x < 0){
        speed *= -1;
  }
  
  
}

function drawHouse(houseX, houseY, houseWidth, houseHeight) 
{
  // rect(houseX, houseY, houseWidth, houseHeight)
  const frontY = houseY + houseHeight * 0.4;
  const frontHeight = houseHeight * 0.6;
  
  //create front of house
  fill(158, 13, 13)
    rect(houseX, frontY, houseWidth, frontHeight);
  //create roof
  fill(158, 13, 13)
  stroke(252, 250, 250)
  strokeWeight(5)
  triangle(houseX, frontY,
           houseX + houseWidth * 0.5, houseY,
           houseX + houseWidth, frontY);
  
  // create windows
  // const windowWidth = houseWidth * 0.25;
  // const windowHeight = houseHeight * 0.25;
  // const leftWindowX = houseX + houseWidth * 0.25;
  // const leftWindowY = houseY + houseHeight * 0.25;
  // rect(leftWindowX, leftWindowY, windowWidth, windowHeight);
  
  //door variables
  fill(158, 13, 13)
  strokeWeight(3)
  stroke(252, 250, 250)
  const doorWidth = houseWidth * 0.5;
  const doorHeight = frontHeight * 0.7;
  const doorX = houseX + houseWidth * 0.5 - doorWidth * 0.5;
  const doorY = houseY + houseHeight - doorHeight;
  
  //draw door
  rect(doorX, doorY, doorWidth, doorHeight);
  
  // X over the door 
  const inset = 3;
  line(doorX + inset, doorY + inset, doorX + doorWidth - inset, doorY + doorHeight - inset);
  line(doorX + doorWidth - inset, doorY + inset, doorX + inset, doorY + doorHeight - inset);

  const doorknobX = doorX + doorWidth * 0.75;
  const doorknobY = doorY + doorHeight * 0.5;
  const doorknobSize = houseWidth * 0.05;
  fill(252, 250, 250)
    rect(doorknobX, doorknobY, doorknobSize);

  
}