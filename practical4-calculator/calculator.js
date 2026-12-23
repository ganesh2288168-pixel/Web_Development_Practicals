const display = document.getElementById('display');

function appendToDisplay(value) {
    if (display.value === 'Error') display.value = '';
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function applyFunc(type) {
    const val = parseFloat(display.value);
    if (isNaN(val)) {
        display.value = 'Error';
        return;
    }

    let result;
    if (type === 'sin') result = Math.sin(val * Math.PI / 180);
    else if (type === 'cos') result = Math.cos(val * Math.PI / 180);
    else if (type === 'tan') result = Math.tan(val * Math.PI / 180);
    else if (type === 'sqrt') result = val < 0 ? 'Error' : Math.sqrt(val);
    else if (type === 'sq') result = val * val;
    else if (type === 'log') result = val <= 0 ? 'Error' : Math.log10(val);

    display.value = typeof result === 'number' ? Number(result.toFixed(6)) : result;
}

function calculate() {
    try {
        let expr = display.value.trim();
        if (!expr) return;
        if (expr.includes('/0')) {
            display.value = 'Error: Div by 0';
            return;
        }
        const result = Function('"use strict";return (' + expr + ')')();
        display.value = Number.isFinite(result) ? Number(result.toFixed(6)) : 'Error';
    } catch {
        display.value = 'Error';
    }
}