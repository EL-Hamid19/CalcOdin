let firstNumber = '';
let operator = '';
let secondNumber = '';
let firstNumberFlag = false;
const op_arr = [...document.querySelectorAll('.op')];
const number_arr = [...document.querySelectorAll('.num')];
const equal_btn = document.querySelector(".equal");
const clear_btn = document.querySelector(".clear");
const display = document.querySelector(".displayBox");

// for (let i in op_arr) {
//     op_arr[i].addEventListener("click", () => {
//         if (!operator) {
//             operator = op_arr[i].textContent;
//             display.textContent += `${op_arr[i].textContent} `;
//             firstNumberFlag = true;
//         } else {
//             firstNumber = operate(firstNumber,operator,secondNumber);
//             operator = op_arr[i].textContent;
//             display.textContent = `${firstNumber} ${operator} `;
//             secondNumber = '';
//         }
//     });
// }
// for (let i in number_arr) {
//     number_arr[i].addEventListener("click", () => {
//         if (!firstNumber && !secondNumber && !operator) display.textContent = '';
//         display.textContent += `${number_arr[i].textContent} `;
//         if (!firstNumberFlag) {
//             firstNumber += `${number_arr[i].textContent}`;
//         } else {
//             secondNumber += `${number_arr[i].textContent}`;
//         }
//         console.log(firstNumber);
//         console.log(secondNumber);
//     });
// }

// equal_btn.addEventListener("click", () => {
//     display.textContent = ` ${operate(firstNumber,operator,secondNumber)}`;
//     firstNumberFlag = false;
//     firstNumber = '';
//     secondNumber = '';
//     operator = '';
// })
// clear_btn.addEventListener("click", () => {
//     display.textContent = '';
//     firstNumberFlag = false;
//     firstNumber = '';
//     secondNumber = '';
//     operator = '';
// })

function add(a,b) {
    return a+b;
}

function substract(a,b) {
    return a-b;
}

function multiply(a,b) {
    return a*b;
}

function divide(a,b) {
    if (b == 0) return "Impossible to divide by zero X_X";
    return a/b;
}

function operate(num1 ,operator, num2) {
    let a = parseInt(num1, 10);
    let b = parseInt(num2, 10);
    switch (operator) {
        case '+':
            return add(a,b);
        case '-':
            return substract(a,b);
        case '*':
            return multiply(a,b);
        case '/':
            return divide(a,b);
    }
}
