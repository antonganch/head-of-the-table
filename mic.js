class Mic extends AudioWorkletProcessor {
  constructor() {
    super();
    this.b = new Int16Array(512);
    this.n = 0;
  }
  process([input]) {
    if (input[0])
      for (let v of input[0]) {
        this.b[this.n++] = 32767 * Math.max(-1, Math.min(v, 1));
        if (this.n === 512) {
          this.port.postMessage(this.b);
          this.n = 0;
        }
      }
    return true;
  }
}
registerProcessor("microphone", Mic);
