import Button from "./button.js";
import StaticPlatform from "./staticPlatform.js";
import MovingPlatform from "./movingPlatform.js";

const gameState = {
    intro: "gameIntro",
    active: "gameActive",
};

let currentGameState = gameState.intro;
let startButton;

let platforms = [ 
       new  MovingPlatform (300, 650, 70, 15),
       new StaticPlatform (100, 500, 70, 15),
    ];

function setup() {
    createCanvas(500, 700);
    startButton = new Button(150, 300, 200, 100, "GAME START");
}

function draw() {
    background("lightblue");

    if (currentGameState === gameState.intro) {
        startButton.draw();
    } else if (currentGameState === gameState.active) {
        for (let platform of platforms) {
            platform.draw();
            if (platform instanceof MovingPlatform) {
                platform.move(); 
            }
        }
    }
}
 
function mouseClicked() {
    if (currentGameState === gameState.intro && startButton.isHovered()) {
        currentGameState = gameState.active;
    }
}

window.setup = setup;
window.draw = draw;
window.mouseClicked = mouseClicked;

