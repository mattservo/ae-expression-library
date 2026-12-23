// Dynamic Text Box (Position)
// Aligns shape layer center to "Text Layer" center.
var textLayer = thisComp.layer("Text Layer");
var textRect = textLayer.sourceRectAtTime();
var textPos = textLayer.position;
add(textPos, [textRect.left + textRect.width / 2, textRect.top + textRect.height / 2]);
