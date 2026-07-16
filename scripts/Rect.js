export class Rect {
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

  renderInWorldPos(ctx){
    ctx.strokeStyle = "cyan";
    ctx.strokeRect(this.x,this.y,this.w,this.h);
  }
}
