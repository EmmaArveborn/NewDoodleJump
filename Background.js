import MovingPlatform from "./movingPlatform";
import Platform from "./platformParent";
import StaticPlatform from "./staticPlatform"; 
// Background, 
function setup() {
  createCanvas(500, 700);
  background(138, 206, 250);
}

let platforms = [ 
    new StaticPlatform(50, 300, 70, 15),
    new MovingPlatform (250, 250, 70, 15),
];

function draw (){
    background (138, 206, 250);
for (let platform of platforms) { 
    platform.draw();
}
}