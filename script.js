let firstNumber = '';
let operator = '';
let secondNumber = '';
let result = 0;
let equalClicked = false;
let firstNumberFlag = false;
let commaSeperator = 0;
let commaIndex = 3;
const op_arr = [...document.querySelectorAll('.op')];
const number_arr = [...document.querySelectorAll('.num')];
const equal_btn = document.querySelector(".equal");
const clear_btn = document.querySelector(".clear");
const dot_btn = document.querySelector(".dot");
const display = document.querySelector(".displayBox");
const clickEvent = new MouseEvent('click', {
  bubbles: true,
  cancelable: true
});
for (let i in op_arr) {
    op_arr[i].addEventListener("click", () => {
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
            firstNumber = operate(firstNumber,operator,secondNumber);
            if (firstNumber == "Error X_X") {
                display.textContent = `${firstNumber}`;
                firstNumberFlag = false;
                firstNumber = '';
                secondNumber = '';
                operator = '';
                commaSeperator = 0;
                return;
            }
            operator = op_arr[i].textContent;
            display.textContent = ' ' + Number(firstNumber).toLocaleString("en-US") + ` ${operator} `;
            secondNumber = '';
        }
    });
}
for (let i in number_arr) {
    number_arr[i].addEventListener("click", () => {
        if (equalClicked) {
            clear_btn.dispatchEvent(clickEvent);
            equalClicked = false;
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
        display.textContent += `${number_arr[i].textContent}`;
    });
}

equal_btn.addEventListener("click", () => {
    equalClicked = true;
    result = operate(firstNumber,operator,secondNumber);
    firstNumber = `${result}`;
    display.textContent = ' ' + Number(firstNumber).toLocaleString("en-US");
    secondNumber = '';
    operator = '';
    commaSeperator = 0;
});

dot_btn.addEventListener("click", () => {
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
    display.textContent = '0';
    firstNumberFlag = false;
    firstNumber = '';
    secondNumber = '';
    operator = '';
    commaSeperator = 0;
});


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
    }
}
