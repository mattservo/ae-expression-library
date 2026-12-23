// Dynamic Text Box (Position)
// Aligns shape layer center to "Text Layer" center.
textLayer = thisComp.layer("Text Layer");
textRect = textLayer.sourceRectAtTime();
textPos = textLayer.position;
add(textPos, [textRect.left + textRect.width / 2, textRect.top + textRect.height / 2]);
