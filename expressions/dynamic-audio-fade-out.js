// Dynamic Audio Fade-Out
// Automatically fades audio out over the final second of the layer.
fadeDuration = 1;
endFadeTime = outPoint - fadeDuration;

if (time >= endFadeTime) {
  fadeAmount = linear(time, endFadeTime, outPoint, 1, 0);
  fadeAmount * 100;
} else {
  100;
}
