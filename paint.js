
let paint;
let red;
let blue;
let black;
let white;
let ran;

// let blackSwatch = document.getElementById('black');
// let greenSwatch = document.getElementById('green');
// let redSwatch = document.getElementById('red');
// let whiteSwatch = document.getElementById('white');

function setup() {
    canvasHolder = document.getElementById('canvas-container');
    paletteHolder = document.getElementById('palette');
   
    width = canvasHolder.clientWidth;
    height = canvasHolder.clientHeight;
    canvas = createCanvas(width,height);
    canvas.parent('canvas-container');
    
    red = color(255,0,0);
    
    blue = color(0,0,255);
    black = color(0,0,0);
    white = color(255,255,255);
    green = color(0,255,0)
    paint = black;
  }
  
  function draw() {
    
    if(mouseIsPressed=== true){
      randomColor()
      noStroke();
      let d = random(width/6)
      fill(paint)
      //fill(0,color,0)
      circle(mouseX,mouseY,d)
    }
  }

  function mouseReleased() {
    if(paint === ran){
      randomColor()
    }
  }

  function keyPressed() {
    if(key === 'c' ){
        background(255)
    }
  }
  // console.log(paint);
  //   blackSwatch.addEventListener("click", () => {
  //     console.log(paint);
  //     paint = black;
  // })
  function mouseClicked(event){
    let classes = event.target.classList;
    if(classes.contains("red"))paint = red;
    if(classes.contains("blue"))paint = blue;
    if(classes.contains("black"))paint = black;
    if(classes.contains("white"))paint = white;
    if(classes.contains("green"))paint = green;
    if(classes.contains("random")) randomColor();
  }

  function randomColor() {
    let r = random(256);
    let g = random(256);
    let b = random(256);
    ran = color(r,g,b); 
    paint = ran;
  }

window.addEventListener('resize',setup);



  