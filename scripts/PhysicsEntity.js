import { PhysicsRect } from "./PhysicsRect.js";

export class PhysicsEntity extends PhysicsRect {
  constructor(x, y, w, h) {
    super(x, y, w, h);
    //movement
    this.xVelocity = 0;
    this.yVelocity = 0;

    //gravity dependency
    this.gravityFactor = 1;
    this.gravity = 2800; //px per sec
    this.terminalVelocity = 3200; //px per second
    this.fallingGravityFactor = 1; //Meaning gravity is that many times when the charater is falling only.
  }

  applyGravity(dt) {
    this.yVelocity = Math.min(
      this.yVelocity + this.gravity * this.gravityFactor * this.fallingGravityFactor * dt,
      this.terminalVelocity,
    );
    this.y += this.yVelocity * dt;
  }
}
