// Conditional Keyword Line Break
// Capitalizes comp name and breaks before uppercase "City" or "County".
function capitalizeWords(str) {
  return str.split(" ").map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

var compName = thisComp.name;

if (compName.indexOf("City") !== -1) {
  var parts = compName.split("City");
  parts[0] = parts[0].trim();
  parts[1] = "City" + parts[1].trim();
  var newText = parts.join("\r");
  capitalizeWords(newText);
} else if (compName.indexOf("County") !== -1) {
  var parts = compName.split("County");
  parts[0] = parts[0].trim();
  parts[1] = "County" + parts[1].trim();
  var newText = parts.join("\r");
  capitalizeWords(newText);
} else {
  capitalizeWords(compName);
}
