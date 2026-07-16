import { Player } from "./scripts/Player.js";
import { Inputs } from "./scripts/Inputs.js";
import { PhysicsEntity } from "./scripts/PhysicsEntity.js";
class Game {
  constructor() {
    this.canvas = document.getElementById("game");
    this.canvasW = 1080;
    this.canvasH = 720;
    this.canvas.width = this.canvasW;
    this.canvas.height = this.canvasH;
    this.ctx = this.canvas.getContext("2d");
    this.ctx.imageSmoothingEnabled = false;

    this.scale = 1; // canvas kati times thulo xa vCanvas vhanda
    this.vCanvas = document.createElement("canvas");
    this.vCanvasW = this.canvasW / this.scale;
    this.vCanvasH = this.canvasH / this.scale;
    this.vCanvas.width = this.vCanvasW;
    this.vCanvas.height = this.vCanvasH;
    this.vCtx = this.vCanvas.getContext("2d");
    this.vCtx.imageSmoothingEnabled = false;
    this.init();
  }

  async init() {
    //main loop dependencies
    this.nowMs = performance.now();
    this.prevMs = this.nowMs;
    this.deltaTime = 0;

    // fixed update
    this.updateFrequency = 60;
    this.perFrameUpdateTime = 1 / this.updateFrequency; //seconds
    this.updateAccumulator = 0;

    //Debug dependencies
    this.currentFps = 0;

    //Inputs
    this.inputs = new Inputs();
    this.bindInputs();

    //Entities
    this.player = new Player(this, 200, 0, 35, 65);
    //temp obstacle
    this.platform = new PhysicsEntity(150, 400, 500, 20);

    this.gameloop();

    //asset loading
    await this.loadAssets();
  }

  bindInputs() {
    document.addEventListener("keydown", (e) => {
      switch (e.code) {
        case "KeyA":
          this.inputs.aPressed = true;
          break;
        case "KeyD":
          this.inputs.dPressed = true;
          break;
        case "KeyW":
          this.inputs.wPressed = true;
          break;
        case "KeyS":
          this.inputs.sPressed = true;
          break;

        case "Enter":
          this.inputs.enterPressed = true;
          break;
      }
    });
    document.addEventListener("keyup", (e) => {
      switch (e.code) {
        case "KeyA":
          this.inputs.aPressed = false;
          break;
        case "KeyD":
          this.inputs.dPressed = false;
          break;
        case "KeyW":
          this.inputs.wPressed = false;
          break;
        case "KeyS":
          this.inputs.sPressed = false;
          break;

        case "Enter":
          this.inputs.enterPressed = false;
          break;
      }
    });
  }

  async loadAssets() {}

  gameloop() {
    //delta time calculation
    this.nowMs = performance.now();
    this.deltaTime = (this.nowMs - this.prevMs) / 1000; //converting into second
    this.prevMs = this.nowMs;

    this.updateAccumulator += this.deltaTime;
    while (this.updateAccumulator >= this.perFrameUpdateTime) {
      this.fixedUpdate(this.deltaTime);
      this.updateAccumulator -= this.perFrameUpdateTime;
    }

    this.render(this.vCtx);

    requestAnimationFrame(() => this.gameloop());
  }

  fixedUpdate(dt) {
    this.player.update(dt);
  }

  render(ctx) {
    ctx.clearRect(0, 0, this.vCanvasW, this.vCanvasH);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, this.vCanvasW, this.vCanvasH);

    this.renderGame(ctx);
    //rendering vCtx into ctx
    this.ctx.clearRect(0, 0, 250, 250);
    this.ctx.fillStyle = "grey";
    this.ctx.fillRect(0, 0, this.canvasW, this.canvasH);
    this.ctx.drawImage(this.vCanvas, 0, 0, this.canvasW, this.canvasH);
  }

  renderGame(ctx) {
    this.player.render(ctx);
    this.platform.renderInWorldPos(ctx);
  }
}

const game = new Game();
