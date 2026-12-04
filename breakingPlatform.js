import Platform from "./platformParent";

export default class BreakingPlatform extends Platform {
    constructor (x, y, width, height){
    super (x,y, width, height);
    this.isBroken = false; 
 }
 draw () { 
    if (!this.isBroken){
    fill (137, 81, 41);
    rect ( this.xPos, this.yPos, 70, 15);
 }
}
break () { 
    this.isBroken = true;
}
}