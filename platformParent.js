export default class Platform { 
   
constructor(x, y, width, height){ 
    this.xPos = x; 
    this.yPos= y; 
    this.width = width; 
    this.height= height;
}
draw () {
    fill ( 1, 50, 32); 
    rect (this.xPos, this.yPos, this.width, this.height);
}
}