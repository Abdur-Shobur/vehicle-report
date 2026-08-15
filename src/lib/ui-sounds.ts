export type UiSoundType = "create" | "update" | "delete" | "error";

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

function playTone(
  ctx: AudioContext,
  destination: AudioNode,
  frequency: number,
  startTime: number,
  duration: number,
  volume: number,
  type: OscillatorType = "sine"
) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

function playSequence(
  frequencies: number[],
  volume: number,
  noteDuration = 0.08,
  gap = 0.04
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const masterGain = ctx.createGain();
  masterGain.gain.value = volume;
  masterGain.connect(ctx.destination);

  const startTime = ctx.currentTime;
  frequencies.forEach((frequency, index) => {
    const noteStart = startTime + index * (noteDuration + gap);
    playTone(ctx, masterGain, frequency, noteStart, noteDuration, volume * 0.35);
  });
}

export function playUiSound(type: UiSoundType, volume = 0.5) {
  const clampedVolume = Math.min(1, Math.max(0, volume));

  switch (type) {
    case "create":
      playSequence([523.25, 659.25, 783.99], clampedVolume);
      break;
    case "update":
      playSequence([440, 554.37, 659.25], clampedVolume);
      break;
    case "delete":
      playSequence([392, 329.63, 261.63], clampedVolume, 0.1, 0.05);
      break;
    case "error":
      playSequence([220, 196], clampedVolume, 0.12, 0.06);
      break;
  }
}
