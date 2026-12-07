import Button from "./button.js";
import StaticPlatform from "./staticPlatform.js";
import MovingPlatform from "./movingPlatform.js";
import BreakingPlatform from "./breakingPlatform.js";
import generatePlatforms, {generatePlatform} from "./generatePlatforms.js";
import Character from "./character.js";

const gameState = {
    intro: "gameIntro",
    lose: "gameLose",
    active: "gameActive",
};

let currentGameState = gameState.intro;
let startButton;
let restartButton;
let character;
const platformGap = 70;
let platforms = [];

const scrollLine = 300;
let backgroundOffset = 0;

function setup() {
    createCanvas(400, 700);
    startButton = new Button(100, 300, 200, 100, "GAME START");
    restartButton = new Button(100, 400, 200, 100, "REPLAY");
}

function startGame() {
    platforms = generatePlatforms();
    platforms.push(new StaticPlatform(0, 690, 400, 15));
    platforms.push(new StaticPlatform(100, 640, 70, 15));
    character = new Character(185, 600);
    backgroundOffset = 0;
    currentGameState = gameState.active;
}

function draw() {
    background(82, 153, 211);

    if (currentGameState === gameState.intro) {
        startButton.draw();
        
    } else if (currentGameState === gameState.active) {

    character.fall();
    if (character.yPos < scrollLine) {
        const scrollAmount = scrollLine - character.yPos;
        character.yPos = scrollLine;

        for (let platform of platforms) {
            platform.yPos += scrollAmount;
        }
        backgroundOffset += scrollAmount;
    }

    platforms = platforms.filter((platform) => platform.yPos < height);

    let highestY = height;
    for (let platform of platforms) {
        if (platform.yPos < highestY) {
            highestY = platform.yPos;
        }
    }

    while (highestY > -platformGap) {
        highestY -= platformGap;
        platforms.push(generatePlatform(highestY));
    }

    character.moveSideways();

        for (let platform of platforms) {
            platform.draw();

         if(platform instanceof MovingPlatform) {
            platform.move(); 
         }

         if (platform instanceof BreakingPlatform && platform.isBroken) {
           continue;
         }

         if (character.isColliding(platform)){
            character.jump();

            if (platform instanceof BreakingPlatform) {
                platform.break();
            }
         } 
        }

        if (character.yPos > height) {
            currentGameState = gameState.lose;
        }  

      character.draw(); 
    } else if (currentGameState === gameState.lose) {
        push();
        textAlign(CENTER, CENTER);
        textSize(48);
        textFont("Garamond");
        textStyle(BOLD);
        fill(1, 50, 32);
        text("GAME OVER", width / 2, height / 2 - 50);
        text("Score: " + Math.floor(backgroundOffset / 100), width / 2, height / 2);
        pop();

        restartButton.draw();
    } 
}

function mouseClicked() {
    if (currentGameState === gameState.intro && startButton.isHovered()) {
        startGame();
    }
    else if (currentGameState === gameState.lose && restartButton.isHovered()) {
        startGame();
    }
}

window.setup = setup;
window.draw = draw;
window.mouseClicked = mouseClicked;

