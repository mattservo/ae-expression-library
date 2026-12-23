// Auto-Scale to Max Width
// Scales text down proportionally when it exceeds the "Max Width" slider.
var maxW = effect("Max Width")("Slider");
var w = thisLayer.sourceRectAtTime().width;
var targetScale = w > 0 ? (maxW / w) * 100 : value[0];
var s = clamp(targetScale, 0, value[1]);
[s, s];
