/**
 * Piecewise keyframe interpolation with smoothstep easing.
 * Shared between ScrollingTorus and HandsComposition.
 */
export function interpolateKeyframes(t: number, keyframes: [number, number][]): number {
  if (t <= keyframes[0][0]) return keyframes[0][1];
  if (t >= keyframes[keyframes.length - 1][0]) return keyframes[keyframes.length - 1][1];

  for (let i = 0; i < keyframes.length - 1; i++) {
    const [t0, v0] = keyframes[i];
    const [t1, v1] = keyframes[i + 1];
    if (t >= t0 && t <= t1) {
      const localT = (t - t0) / (t1 - t0);
      const smoothT = localT * localT * (3 - 2 * localT);
      return v0 + (v1 - v0) * smoothT;
    }
  }
  return keyframes[keyframes.length - 1][1];
}
