// Auto-Center Anchor Point
// Centers anchor point to layer bounds at frame 0 (ignores Text Animators).
sourceRect = sourceRectAtTime(0, true);
centerX = sourceRect.left + sourceRect.width / 2;
centerY = sourceRect.top + sourceRect.height / 2;
compCenter = toComp([centerX, centerY]);
fromComp(compCenter);
