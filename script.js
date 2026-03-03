let display = document.getElementById("display");
let historyBox = document.getElementById("history");

// Append numbers/operators
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        historyBox.innerHTML += expression + " = " + result + "<br>";
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Square root
function squareRoot() {
    if (display.value !== "") {
        let result = Math.sqrt(parseFloat(display.value));
        historyBox.innerHTML += "√(" + display.value + ") = " + result + "<br>";
        display.value = result;
    }
}

// Square
function square() {
    if (display.value !== "") {
        let result = Math.pow(parseFloat(display.value), 2);
        historyBox.innerHTML += "(" + display.value + ")² = " + result + "<br>";
        display.value = result;
    }
}

// Trigonometric functions (Degree mode)
function sin() {
    let result = Math.sin(parseFloat(display.value) * Math.PI / 180);
    historyBox.innerHTML += "sin(" + display.value + ") = " + result + "<br>";
    display.value = result;
}

function cos() {
    let result = Math.cos(parseFloat(display.value) * Math.PI / 180);
    historyBox.innerHTML += "cos(" + display.value + ") = " + result + "<br>";
    display.value = result;
}

function tan() {
    let result = Math.tan(parseFloat(display.value) * Math.PI / 180);
    historyBox.innerHTML += "tan(" + display.value + ") = " + result + "<br>";
    display.value = result;
}

// Log base 10
function log() {
    let result = Math.log10(parseFloat(display.value));
    historyBox.innerHTML += "log(" + display.value + ") = " + result + "<br>";
    display.value = result;
}

// Keyboard Support
document.addEventListener("keydown", function(event) {
    if (!isNaN(event.key) || "+-*/.%".includes(event.key)) {
        appendValue(event.key);
    }
    if (event.key === "Enter") {
        calculate();
    }
    if (event.key === "Backspace") {
        deleteLast();
    }
    if (event.key === "Escape") {
        clearDisplay();
    }
});