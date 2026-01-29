const display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Scientific functions
function sin() {
  display.value = Math.sin(Number(display.value) * Math.PI / 180);
}

function log() {
  display.value = Math.log10(Number(display.value));
}

function sqrt() {
  display.value = Math.sqrt(Number(display.value));
}
