// Dynamic Audio Fade-Out
// Automatically fades audio out over the final second of the layer.
var fadeDuration = 1;
var endFadeTime = outPoint - fadeDuration;

if (time >= endFadeTime) {
  var fadeAmount = linear(time, endFadeTime, outPoint, 1, 0);
  fadeAmount * 100;
} else {
  100;
}
