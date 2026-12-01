let firstNumber = '';
let operator = '';
let secondNumber = '';
let result = 0;
let equalClicked = false;
let firstNumberFlag = false;
let fractClicked = false;
let percentageClicked = false;
let commaSeperator = 0;
let commaIndex = 3;
const op_arr = [...document.querySelectorAll('.op')];
const number_arr = [...document.querySelectorAll('.num')];
const equal_btn = document.querySelector(".equal");
const clear_btn = document.querySelector(".clear");
const dot_btn = document.querySelector(".dot");
const percentage_btn = document.querySelector(".percentage");
const pi_btn = document.querySelector(".pi");
const display = document.querySelector(".displayBox");
const backspace_btn = document.querySelector(".backspaceBtn");
const fract_btn = document.querySelector(".fraction");
const clickEvent = new MouseEvent('click', {
  bubbles: true,
  cancelable: true
});

function reset() {
    firstNumberFlag = false;
    firstNumber = '';
    secondNumber = '';
    operator = '';
    commaSeperator = 0;
    pi_btn.disabled = false;
}

for (let i in op_arr) {
    op_arr[i].addEventListener("click", () => {
        if (fractClicked || percentageClicked) {
            clear_btn.dispatchEvent(clickEvent);
            fractClicked = false;
            percentageClicked = false;
        }
        if (!firstNumber) return;
        if (pi_btn.disabled) {
            pi_btn.disabled = false;
        }
        commaIndex += 3 + commaSeperator;
        commaSeperator = 0;
        if (equalClicked) equalClicked = false;
        if (!operator) {
            operator = op_arr[i].textContent;
            display.textContent += ` ${op_arr[i].textContent} `;
            firstNumberFlag = true;
        } else {
            if (!secondNumber) {
                display.textContent = display.textContent.replace(`${operator}`, `${op_arr[i].textContent}`);
                operator = op_arr[i].textContent;
                commaSeperator = 0;
                return;
            }
            if (precedence(operator) >= precedence(op_arr[i].textContent)) {
                firstNumber = operate(firstNumber,operator,secondNumber);
                operator = op_arr[i].textContent;
                display.textContent += ` ${operator} `;
            } else {
                firstNumber = operate(firstNumber,op_arr[i].textContent,secondNumber);
                display.textContent += ` ${op_arr[i].textContent} `;
            }
            if (firstNumber == "Error X_X") {
                display.textContent = `${firstNumber}`;
                reset();
                return;
            }
            secondNumber = '';
        }
    });
}
for (let i in number_arr) {
    number_arr[i].addEventListener("click", () => {
        if (pi_btn.disabled && !operator && !firstNumber) {
            console.log("type an operator first");
            return;
        }
        if (equalClicked || fractClicked || percentageClicked) {
            clear_btn.dispatchEvent(clickEvent);
            equalClicked = false;
            fractClicked = false;
            percentageClicked = false;
        }
        if (!firstNumber && !secondNumber && !operator) display.textContent = '';
        if (!firstNumberFlag) {
            if (commaSeperator == 3 && !firstNumber.includes('.')) {
                display.textContent = display.textContent.slice(0,commaIndex) + ',' + display.textContent.slice(commaIndex);
                commaIndex+= 4;
                commaSeperator = 0;
            }
            commaSeperator++;
            firstNumber += `${number_arr[i].textContent}`;
        } else {
            if (commaSeperator == 3 && !secondNumber.includes('.')) {
                display.textContent = display.textContent.slice(0,commaIndex) + ',' + display.textContent.slice(commaIndex);
                commaIndex+= 4;
                commaSeperator = 0;
            }
            secondNumber += `${number_arr[i].textContent}`;
            commaSeperator++;
        }
        pi_btn.disabled = true;
        display.textContent += `${number_arr[i].textContent}`;
    });
}

equal_btn.addEventListener("click", () => {
    if (!firstNumber) return;
    if (firstNumber && !operator && !secondNumber) return;
    equalClicked = true;
    result = operate(firstNumber,operator,secondNumber);
    reset();
    firstNumber = `${result}`;
    firstNumberFlag = true;
    display.textContent = ' ' + Number(firstNumber).toLocaleString("en-US");
});

dot_btn.addEventListener("click", () => {
    if (equalClicked || fractClicked || percentageClicked) {
        clear_btn.dispatchEvent(clickEvent);
        equalClicked = false;
        fractClicked = false;
        percentageClicked = false;
    }
    if (!firstNumber) return;
    if (operator && !secondNumber) return;
    if (!operator && !firstNumber.includes('.')) {
        firstNumber += '.';
        display.textContent += '.';
    }
    if (operator && !secondNumber.includes('.')) {
        secondNumber += '.';
        display.textContent += '.';
    }
});

clear_btn.addEventListener("click", () => {
    display.textContent = '';
    reset();
});

pi_btn.addEventListener("click" , () => {
    if (firstNumber == '') {
        firstNumber = `${Math.PI}`;
        display.textContent = pi_btn.textContent;
        firstNumberFlag = true;
    } else if (secondNumber == '') {
        display.textContent += pi_btn.textContent;
        secondNumber = `${Math.PI}`;
    }
    pi_btn.disabled = true;
});

percentage_btn.addEventListener('click', () => {
    if (firstNumber && !operator && !secondNumber) {
        operator = '%';
        secondNumber = '100';
        equal_btn.dispatchEvent(clickEvent);
    }
    percentageClicked = true;
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Backspace") {
        if (display.textContent.at(-2) == ',') {
            display.textContent = display.textContent.slice(0,-2);
            commaSeperator = 3;
            return;
        }
        display.textContent = display.textContent.slice(0,-1);
        if (commaSeperator > 0) {
            commaSeperator--;
        }
    }
});

document.addEventListener("keydown", (event) => {
  const btn = document.querySelector(`button[data-key="${event.key}"]`);
  if (btn && !btn.disabled) {
    btn.click();
  }
});

backspace_btn.addEventListener("click", (event) => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: "Backspace" }));
    backspace_btn.blur();
})

fract_btn.addEventListener("click", () => {
    if (firstNumber && !operator && !secondNumber) {
        secondNumber = firstNumber;
        firstNumber = '1';
        operator = '\u00F7';
        equal_btn.dispatchEvent(clickEvent);
    }
    fractClicked = true;
})

function add(a,b) {
    return a+b;
}

function substract(a,b) {
    return a-b;
}

function multiply(a,b) {
    return parseFloat((a*b).toFixed(3), 10);
}

function divide(a,b) {
    if (b == 0) return "Error X_X";
    return parseFloat((a/b).toFixed(3), 10);
}

function precedence(op) {
    if (op == '+' || op == '\u2212') return 1;
    if (op == '\u00D7' || op == '\u00F7') return 2;
}

function operate(num1 ,operator, num2) {
    let a = parseFloat(num1, 10);
    let b = parseFloat(num2, 10);
    if (!num1 || !operate || !num2) return ''; 
    switch (operator) {
        case '+':
            return add(a,b);
        case '\u2212':
            return substract(a,b);
        case '\u00D7':
            return multiply(a,b);
        case '\u00F7':
            return divide(a,b);
        case '%':
            return divide(a,100);
    }
}
