import { Rect } from "./Rect.js";

export class PhysicsRect extends Rect {
  constructor(x, y, w, h) {
    super(x, y, w, h);
    this.gridX = 0;
    this.gridY = 0;
  }
}
