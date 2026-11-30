let firstNumber = '';
let operator = '';
let secondNumber = '';
let result = 0;
let equalClicked = false;
let firstNumberFlag = false;
let commaSeperator = 0;
let commaIndex = 3;
let Factorial_memo = {}
const op_arr = [...document.querySelectorAll('.op')];
const number_arr = [...document.querySelectorAll('.num')];
const equal_btn = document.querySelector(".equal");
const clear_btn = document.querySelector(".clear");
const dot_btn = document.querySelector(".dot");
const fact_btn = document.querySelector(".factorial");
const percentage_btn = document.querySelector(".percentage");
const pi_btn = document.querySelector(".pi");
const display = document.querySelector(".displayBox");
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
    fact_btn.disabled = false;
}

for (let i in op_arr) {
    op_arr[i].addEventListener("click", () => {
        if (!firstNumber) return;
        if (pi_btn.disabled) {
            pi_btn.disabled = false;
        }
        if (fact_btn.disabled) {
            fact_btn.disabled = false;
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
            firstNumber = operate(firstNumber,operator,secondNumber);
            if (firstNumber == "Error X_X") {
                display.textContent = `${firstNumber}`;
                reset();
                return;
            }
            operator = op_arr[i].textContent;
            display.textContent += ` ${operator} `;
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
        if (fact_btn.disabled && !operator) {
            console.log("type an operator first");
            return;
        }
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
        pi_btn.disabled = true;
        display.textContent += `${number_arr[i].textContent}`;
    });
}

equal_btn.addEventListener("click", () => {
    if (!firstNumber) return;
    if (firstNumber && !operator && !secondNumber && !fact_btn.disabled) return;
    equalClicked = true;
    if (fact_btn.disabled) {
        if (firstNumber == "Not Int") {
            display.textContent = 'Please Enter an integer number';
            reset();
            return;
        }
        if (firstNumber && operator && secondNumber) {
            result = operate(firstNumber, operator, secondNumber);
            display.textContent = ' ' + Number(result).toLocaleString("en-US");
            reset();
            firstNumber = `${result}`;
            firstNumberFlag = true;
            return;
        }
        display.textContent = ' ' + Number(firstNumber).toLocaleString("en-US");
        reset();
        firstNumber = `${result}`;
        firstNumberFlag = true;
        return;
    }
    result = operate(firstNumber,operator,secondNumber);
    reset();
    firstNumber = `${result}`;
    firstNumberFlag = true;
    display.textContent = ' ' + Number(firstNumber).toLocaleString("en-US");
});

dot_btn.addEventListener("click", () => {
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

fact_btn.addEventListener("click", () => {
    if ((!firstNumber || operator) && !secondNumber) {
        return;
    } else if (firstNumber && !operator) {
        firstNumber = `${factorial(firstNumber)}`;
    } else if (secondNumber) {
        secondNumber = `${factorial(secondNumber)}`;
    }
    display.textContent += '!';
    fact_btn.disabled = true;
})
percentage_btn.addEventListener('click', () => {
    if (firstNumber && !operator && !secondNumber) {
        operator = '%';
        secondNumber = '100';
        equal_btn.dispatchEvent(clickEvent);
    }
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
        console.log(commaSeperator);
    }
});

document.addEventListener("keydown", (event) => {
  const btn = document.querySelector(`button[data-key="${event.key}"]`);
  if (btn && !btn.disabled) {
    btn.click();
  }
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

function factorial(n) {
    if (`${n}`.includes('.')) {
        return "Not Int";
    }
    if (n in Factorial_memo) {
        return Factorial_memo[n];
    }
    if (n <= 1) {
        return 1;
    }
    Factorial_memo[n] = n * factorial(n-1);
    return Factorial_memo[n];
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
