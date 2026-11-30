import Platform from "./platformParent.js";

export default class MovingPlatform extends Platform {
  constructor(x, y, width, height) {
    super(x, y, width, height);

    this.maxX = 500 - this.width;
    this.minX = 0;
    this.speed = 2;
  }

  draw() {
    fill (1, 50, 32);
    rect(this.xPos, this.yPos, this.width, this.height);
  }

  move() {
    this.xPos += this.speed;

    if (this.xPos >= this.maxX) {
      this.speed = -2;
    } else if (this.xPos <= this.minX) {
      this.speed = 2;
    }
  }
}
