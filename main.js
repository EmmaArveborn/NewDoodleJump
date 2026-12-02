import Button from "./button.js";
import StaticPlatform from "./staticPlatform.js";
import MovingPlatform from "./movingPlatform.js";
import BreakingPlatform from "./breakingPlatform.js";
import generatePlatforms from "./generatePlatforms.js";
import Character from "./character.js";

const gameState = {
    intro: "gameIntro",
    active: "gameActive",
};

let currentGameState = gameState.intro;
let startButton;
 

let platforms = [
    new MovingPlatform (50, 600, 70, 15), 
    new StaticPlatform (150, 650, 70, 15),
    new BreakingPlatform (200, 550, 70,15),
];

function setup() {
    createCanvas(400, 700);
    startButton = new Button(100, 300, 200, 100, "GAME START");
    character = new Character (250, 670);
}

function draw() {
    background("lightblue");

    if (currentGameState === gameState.intro) {
        startButton.draw();
    } else if (currentGameState === gameState.active) {
        for (let platform of platforms) {
            platform.draw();
         if(platform instanceof MovingPlatform) {
            platform.move(); 
         if (platform instanceof BreakingPlatform) {
            platform.break();
          } 
        }

      }
      character.draw(); 
    }
}

 
function mouseClicked() {
    if (currentGameState === gameState.intro && startButton.isHovered()) {
        currentGameState = gameState.active;
        generatePlatforms();
        
    }
}


window.setup = setup;
window.draw = draw;
window.mouseClicked = mouseClicked;

