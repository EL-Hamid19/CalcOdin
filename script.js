let firstNumber = '';
let operator = '';
let secondNumber = '';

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
    switch (operator) {
        case '+':
            return add(num1,num2);
        case '-':
            return substract(num1,num2);
        case '*':
            return multiply(num1,num2);
        case '/':
            return divide(num1,num2);
    }
}
