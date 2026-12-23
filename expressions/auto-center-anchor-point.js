// Auto-Center Anchor Point
// Centers anchor point to layer bounds at frame 0 (ignores Text Animators).
var sourceRect = sourceRectAtTime(0, true);
var centerX = sourceRect.left + sourceRect.width / 2;
var centerY = sourceRect.top + sourceRect.height / 2;
var compCenter = toComp([centerX, centerY]);
fromComp(compCenter);
