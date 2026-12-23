// Dynamic Text Box (Size)
// Resizes shape layer to match "Text Layer" bounds with padding.
textLayer = thisComp.layer("Text Layer");
padding = 20;
textRect = textLayer.sourceRectAtTime();
[textRect.width + padding * 2, textRect.height + padding * 2];
