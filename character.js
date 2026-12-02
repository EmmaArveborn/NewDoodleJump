

export default class Character{ 
   

    constructor (x, y, width, height){
    this.xPos = x;
    this.yPos = y; 
    this.width = width;
    this.height = height; 
    }
    draw () {  
        // legs 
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
        fill (250,250, 250);
        stroke (33, 33, 33);
        strokeWeight(0.5);
        circle (this.xPos -3, this.yPos -1, 3);
        fill (10,10,10); 
        circle ( this.xPos -3, this.yPos -1, 0.5);

        fill (250, 250,250); 
       
        circle (this.xPos + 3, this.yPos -1, 3);
       
        fill(10,10,10);
        circle (this.xPos +3, this.yPos -1, 0.5); 
    }
    
jump (){
        this.yPos -= 100;
    }
fall(){
        this.yPos += 20;
    }
isColliding (object){
    if ( Math.abs(this.yPos + this.height - object.yPos) < 5 && 
    this.xPos + this.width >= object.xPos &&
    this.xPos<= object.xPos + object.width)
    { return true ;
    }
    return false; 
}
}