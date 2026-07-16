export class Inputs {
  constructor() {
    // Movement
    this.aPressed = false;
    this.wPressed = false;
    this.sPressed = false;
    this.dPressed = false;
    this.leftArrowPressed = false;
    this.upArrowPressed = false;
    this.rightArrowPressed = false;
    this.downArrowPressed = false;

    //interaction
    this.ePressed = false;
    this.enterPressed = false;

    //jump sprint
    this.spacePressed = false;
    this.shiftPressed = false;

    //Mouse inputs
    this.mouseX = null;
    this.mouseY = null;
  }

  resetKeyboard() {
    this.aPressed = false;
    this.wPressed = false;
    this.sPressed = false;
    this.dPressed = false;
    this.leftArrowPressed = false;
    this.upArrowPressed = false;
    this.rightArrowPressed = false;
    this.downArrowPressed = false;
    this.ePressed = false;
    this.enterPressed = false;
    this.spacePressed = false;
    this.shiftPressed = false;
  }

  resetMouse() {
    this.mouseX = null;
    this.mouseY = null;
  }
}
