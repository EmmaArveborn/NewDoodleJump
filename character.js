

export default class Character{ 
   

    constructor (x, y, width, height){
    this.xPos = x;
    this.yPos = y; 
    this.width = 28;
    this.height = 30;
    this.velocityY = 0;
    this.gravity = 0.5;
    this.bounceStrength = -15; 
    }
    draw () {  
        // legs 
        strokeWeight (0.5);
        stroke (33, 33, 33);
        line (this.xPos -7, this.yPos +19, this.xPos -7, this.yPos + 30); 
        line (this.xPos + 7, this.yPos + 19, this.xPos +7, this.yPos + 30);
        
        
        // Body 
        fill (250, 50, 10);
        triangle (this.xPos, this.yPos, this.xPos - 10, this.yPos + 20, this.xPos + 10, this.yPos+ 20);
    
        // skrit hem
        fill (250, 250, 250);
        stroke (211, 211, 211); 
        circle (this.xPos-10, this.yPos + 20, 8);
        circle (this.xPos + 10, this.yPos + 20, 8);
        circle (this.xPos - 6, this.yPos + 21, 8);
        circle (this.xPos + 6, this.yPos + 21, 8);
        circle (this.xPos, this.yPos + 22, 8);

        // head
        fill (197, 140, 133);
        stroke(250, 250, 250); 
        circle (this.xPos, this.yPos, 15);

        fill (211,211,211);
        circle (this.xPos -8, this.yPos, 5);
        circle (this.xPos - 6, this.yPos - 5, 5);
        circle (this.xPos -8, this.yPos -3, 5);

        circle (this.xPos +8, this.yPos, 5);
        circle (this.xPos + 6, this.yPos -5, 5);
        circle (this.xPos + 8, this.yPos -3, 5);


        circle(this.xPos + 3, this.yPos- 7, 5);

        circle (this.xPos -3, this.yPos - 7,5);
        circle (this.xPos, this.yPos - 8, 5);

        // eyes
        fill (25, 25, 112);
        stroke (33, 33, 33);
        strokeWeight(0);
        circle (this.xPos -3, this.yPos -1, 3);
        fill (255, 255, 255); 
        circle ( this.xPos -4, this.yPos -2, 1.5);

        fill (25, 25, 112); 
       
        circle (this.xPos + 3, this.yPos -1, 3);
       
        fill(255, 255, 255);
        circle (this.xPos +2, this.yPos -2, 1.5); 
    }
    
jump (){
        this.velocityY = this.bounceStrength;
    }
fall(){
        this.velocityY += this.gravity;
        this.yPos += this.velocityY;
    }

moveSideways() {
    if (keyIsDown(LEFT_ARROW)){
        this.xPos -= 5;
    }
    if (keyIsDown(RIGHT_ARROW)){
        this.xPos += 5;
    }

    if (this.xPos > width) {
        this.xPos = 0;
    } else if (this.xPos < 0){
        this.xPos = width;
    } 
}

isColliding (platform){
        const feet = this.yPos + this.height;
        const feetBefore = feet - this.velocityY;

        return (
            this.velocityY > 0 &&
            this.xPos + this.width / 2 > platform.xPos &&
            this.xPos - this.width / 2 < platform.xPos + platform.width &&
            feetBefore <= platform.yPos &&
            feet >= platform.yPos
        );
}
}