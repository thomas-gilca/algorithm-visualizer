
export const SPEEDS = [1, 2, 3, 5, 8, 13, 25, 50, 100]; 

export class Player {
  constructor(onChange) {
    this.onChange = onChange; 
    this.steps = [];
    this.index = 0;
    this.playing = false;
    this.speed = 3; 
    this.timer = null;
  }

  get last() {
    return this.steps.length - 1;
  }

  load(steps) {
    this.stop();
    this.steps = steps;
    this.index = 0;
    this.emit();
  }

  goTo(k) {
    this.index = Math.max(0, Math.min(k, this.last));
    this.emit();
  }

  play() {
    if (this.steps.length < 2) return;
    if (this.index >= this.last) this.index = 0;
    this.playing = true;
    this.emit();
    this.tick();
  }

  pause() {
    this.stop();
    this.emit();
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  stop() {
    clearTimeout(this.timer);
    this.playing = false;
  }

  tick() {
    this.timer = setTimeout(() => {
      this.index += 1;
      if (this.index >= this.last) this.playing = false;
      this.emit();
      if (this.playing) this.tick();
    }, 1000 / SPEEDS[this.speed]);
  }

  emit() {
    if (this.steps.length > 0) this.onChange(this.steps[this.index], this);
  }
}