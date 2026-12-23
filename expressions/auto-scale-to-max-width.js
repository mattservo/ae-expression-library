// Auto-Scale to Max Width
// Scales text down proportionally when it exceeds the "Max Width" slider.
maxW = effect("Max Width")("Slider");
w = thisLayer.sourceRectAtTime().width;
targetScale = w > 0 ? (maxW / w) * 100 : value[0];
s = clamp(targetScale, 0, value[1]);
[s, s];
