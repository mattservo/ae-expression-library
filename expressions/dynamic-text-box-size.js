// Dynamic Text Box (Size)
// Resizes shape layer to match "Text Layer" bounds with padding.
var textLayer = thisComp.layer("Text Layer");
var padding = 20;
var textRect = textLayer.sourceRectAtTime();
[textRect.width + padding * 2, textRect.height + padding * 2];
