class Rect {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }
  top() {
    return this.y;
  }
  bottom() {
    return this.y + this.h;
  }
  right() {
    return this.x + this.w;
  }
  left() {
    return this.x;
  }
  centerX() {
    return this.x + this.w / 2.0;
  }
  centerY() {
    return this.y + this.h / 2.0;
  }
}

class PhysicsRect extends Rect {
  constructor(x, y, w, h) {
    super(x, y, w, h);
    this.prevX = x;
    this.prevY = y;
    this.gridX = 0;
    this.gridY = 0;
  }
  intersects(rect) {
    return (
      this.right() > rect.left() &&
      this.bottom() > rect.top() &&
      this.left() < rect.right() &&
      this.top() < rect.bottom()
    );
  }
  intersectsPoint(x, y) {
    return (
      this.right() > x && this.left() < x && y > this.top() && y < this.bottom()
    );
  }
}

class Game {
  constructor() {
    this.canvas = document.getElementById("game");
    this.canvasW = 1080;
    this.canvasH = 720;
    this.canvas.width = this.canvasW;
    this.canvas.height = this.canvasH;
    this.ctx = this.canvas.getContext("2d");
    this.ctx.imageSmoothingEnabled = false;

    this.scale = 2;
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
    //main loop dependenciesa
    this.nowMs = performance.now();
    this.prevMs = this.nowMs;
    this.deltaTime = 0;
    this.gameloop();

    //asset loading
    await this.loadAssets();
  }
  bindInputs() {}
  async loadAssets() {}

  gameloop() {
    //delta time calculation
    this.nowMs = performance.now();
    this.deltaTime = (this.nowMs - this.prevMs) / 1000;
    this.deltaTime = Math.min(this.deltaTime, 0.05);
    this.prevMs = this.nowMs;

    this.update(this.deltaTime);
    this.render(this.vCtx);

    requestAnimationFrame(() => this.gameloop());
  }

  update(dt) {}

  render(ctx) {
    ctx.clearRect(0, 0, this.vCanvasW, this.vCanvasH);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, this.vCanvasW, this.vCanvasH);

    //rendering vCtx into ctx
    this.ctx.clearRect(0, 0, 250, 250);
    this.ctx.fillStyle = "grey";
    this.ctx.fillRect(0, 0, this.canvasW, this.canvasH);
    this.ctx.drawImage(this.vCanvas, 0, 0, this.canvasW, this.canvasH);
  }
}

const game = new Game();
