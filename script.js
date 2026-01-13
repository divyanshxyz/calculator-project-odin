let a = 0, b = 0, operator, prevResult;

function add() {
    return a + b;
}
function subtract() {
    return a - b;
}
function multiply() {
    return a * b;
}
function divide() {
    if (b === 0) displayResult('ERROR');
    return a / b;
}

function operate() {
    switch (operator) {
        case '+':
            return add();
            break;
        case '-':
            return subtract();
            break;
        case 'x':
            return multiply();
            break;
        case '/':
            return divide();
            break;
    }
}


function display(char) {
    let display = document.querySelector("#display")
    display.textContent += char;
}
function displayResult(char) {
    let display = document.querySelector("#display")
    display.textContent = char;
}

function equals() {
    let arr = document.querySelector("#display").textContent.split('');
    let operatorIndex;
    if (arr.indexOf('+') !== -1) {
        operator = '+';
        operatorIndex = arr.indexOf('+');
    }
    else if (arr.indexOf('-') !== -1) {
        operator = '-';
        operatorIndex = arr.indexOf('-');
    }
    else if (arr.indexOf('÷') !== -1) {
        operator = '/';
        operatorIndex = arr.indexOf('÷');
    }
    else if (arr.indexOf('x') !== -1) {
        operator = 'x';
        operatorIndex = arr.indexOf('x');
    }
    else {

    }

    a = Number(arr.slice(0, operatorIndex).join(''));
    b = Number(arr.slice(operatorIndex + 1).join(''));

    console.log(`a=${a}`);
    console.log(`b=${b}`);

    let result;
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
        result = operate();
        prevResult = result;
    }
    else {
        displayResult('ERROR');
    }

    if (typeof result === 'number') {
        if(!Number.isInteger(result)) {
            result = Number(result.toFixed(6));
        }
        displayResult(result);
    }
}

// Event delegation - single listener on parent
let calculator = document.querySelector("#Calculator");
calculator.addEventListener("click", (e) => {
    // Check if a button was clicked
    if (e.target.tagName !== "BUTTON") return;

    let buttonId = e.target.id;
    let buttonText = e.target.textContent;
    const displayDiv = document.querySelector("#display");
    const displayText = displayDiv.textContent;
    const lastChar = displayText.at(-1);

    // Handle number buttons
    if (['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].includes(buttonId)) {
        if (displayText == prevResult) displayDiv.textContent = '';
        display(buttonText);
    }
    // Handle operator buttons
    else if (['add', 'subtract', 'multiply', 'divide'].includes(buttonId) && !['+', '-', 'x', '÷'].includes(lastChar)) {
        display(buttonText);
    }
    // Handle dot button
    else if (buttonId === 'dot' && lastChar !== '.') {
        // Find the last operator position
        const lastOpIndex = Math.max(
            displayText.lastIndexOf('+'),
            displayText.lastIndexOf('-'),
            displayText.lastIndexOf('x'),
            displayText.lastIndexOf('÷')
        );
        // Get current number (everything after last operator, or whole display if no operator)
        const currentNumber = lastOpIndex === -1 ? displayText : displayText.slice(lastOpIndex + 1);
        // Only add dot if current number doesn't already have one
        if (!currentNumber.includes('.')) {
            display('.');
        }
    }
    // Handle equals button
    else if (buttonId === 'equals') {
        equals();
    }
    // Handle clear button
    else if (buttonId === 'clear') {
        displayResult('');
    }
    // Handle delete button
    else if (buttonId === 'delete') {
        let currentDisplay = document.querySelector("#display").textContent;
        displayResult(currentDisplay.slice(0, -1));
    }
});