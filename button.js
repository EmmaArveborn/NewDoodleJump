export default class Button {

    constructor (x, y, width, height, text) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.text = text;
    } 

    draw(){
        push();
        textSize(28);
        textAlign(CENTER, CENTER);
        textFont("Garamond");
        textStyle(BOLD);
        fill(1, 50, 32); //Color of button
        stroke(241, 218, 196);
        strokeWeight(5);
        rect(this.xPos, this.yPos, this.width, this.height, 25);
        fill(241, 218, 196); //Color of text
        noStroke();
        text(this.text, 
            this.xPos + this.width / 2,
            this.yPos + this.height / 2);
        pop();
    }

    isHovered(){
        if (
            mouseX > this.xPos &&
            mouseX < this.xPos + this.width &&
            mouseY > this.yPos &&
            mouseY < this.yPos + this.height
        ) { return true;}
        else { 
            return false;}
    }
}