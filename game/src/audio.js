// Tiny synthesized sound effects; no audio files, no network.
let ctx = null;
export function blip(kind, enabled){
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = {play:[523, 784], hit:[196, 131], coin:[988, 1319], win:[523, 659, 784, 1047], hurt:[220, 165], click:[660]};
    const seq = notes[kind] || notes.click;
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = kind === 'hit' || kind === 'hurt' ? 'sawtooth' : 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.18);
    });
  } catch { /* sound is optional */ }
}
