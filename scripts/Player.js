import { PhysicsEntity } from "./PhysicsEntity.js";

export class Player extends PhysicsEntity {
  constructor(game, x, y, w, h) {
    super(x, y, w, h);
    this.game = game;
    this.init();
  }

  init() {
    this.defaultSpriteColor = "rgba(0,255,255,1)";
    this.flip = false; // means player is facing left

    //movement
    this.direction = 0;
    this.maxXSpeed = 500;
    this.xAccelerationTime = 0.08; //reaches maxSpeed  in that second
    this.xDeAccelerationTime = 0.08; // reaches 0 velocity in that many seconds
    this.accln = this.maxXSpeed / this.xAccelerationTime;
    this.deAccln = this.maxXSpeed / this.xDeAccelerationTime;
    //jumping
    this.isJumping = false;
    this.isFalling = false;
    this.jumpHandeled = false;
    this.jumpVelocity = -1000;
    this.grounded = false;
    this.fallingGravityFactor = 2; //Meaning gravity is that many times when the charater is falling only.
  }

  update(dt) {
    this.getInput();
    this.moveWithInput(dt);
    this.applyGravity(dt);
    this.handelCollision();
  }

  getInput() {
    let left = this.game.inputs.aPressed ? 1 : 0;
    let right = this.game.inputs.dPressed ? 1 : 0;
    this.direction = right - left;
    if (left) {
      this.flip = false;
    }
    if (right) {
      this.flip = true;
    }
    if(this.game.inputs.wPressed){
      this.isJumping = true;
    }else{
      this.isJumping = false;
      this.jumpHandeled = false;
    }
    if(this.yVelocity<=0){
      this.isFalling = false;
      this.fallingGravityFactor = 1;
    }else{
      this.isFalling = true;
      this.fallingGravityFactor = 1;
    }
  }

  moveWithInput(dt) {
    //Accelerating
    if (this.direction > 0) {
      this.xVelocity += this.accln * dt;
      this.xVelocity = Math.min(this.xVelocity, this.maxXSpeed);
    } else if (this.direction < 0) {
      this.xVelocity -= this.accln * dt;
      this.xVelocity = Math.max(this.xVelocity, -this.maxXSpeed);
    } else if (this.direction == 0) {
      //deaccelerating
      if (this.xVelocity > 0) {
        this.xVelocity = Math.max(this.xVelocity - this.deAccln * dt, 0);
      } else if (this.xVelocity < 0) {
        this.xVelocity = Math.min(this.xVelocity + this.deAccln * dt, 0);
      }
    }
    //clamping xVelocity
    this.x += this.xVelocity * dt;

    //jumping
    if(this.isJumping && !this.jumpHandeled){
      this.jumpHandeled = true;
      this.yVelocity = this.jumpVelocity;
    }
  }

  render(ctx) {
    ctx.fillStyle = this.defaultSpriteColor;
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.font = "bold 900px";
    ctx.fillText(this.xVelocity, 500, 500);
  }
  clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }
   //temp collision handel
  handelCollision(){
    if(this.intersects(this.game.platform)){
      this.y = this.game.platform.top() - this.h;
      this.yVelocity = 0;
      this.grounded = true;
    }
  }
}
