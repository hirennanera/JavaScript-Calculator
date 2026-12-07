
let display = document.getElementById("result");

let numberButtons = document.querySelectorAll(".number");

let firstNumber = 0;
let operator = "";
let startNewNumber = true;


// 1. Number Buttons

numberButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (startNewNumber) {
            display.value = button.innerText;
            startNewNumber = false;
        } else {
            display.value += button.innerText;
        }

    });

});


// 2. Clear Button

let clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", function() {

    display.value = "0";
    firstNumber = 0;
    operator = "";
    startNewNumber = true;

});


// 3. Backspace Button

let deleteButton = document.querySelector(".delete");

deleteButton.addEventListener("click", function() {

    if (display.value === "Cannot divide by zero") {
        display.value = "0";
        startNewNumber = true;
        return;
    }

    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }

    startNewNumber = false;

});


// 4. Decimal Button

let decimalButton = document.querySelector(".decimal");

decimalButton.addEventListener("click", function() {

    if (startNewNumber) {
        display.value = "0.";
        startNewNumber = false;
    } 
    else if (!display.value.includes(".")) {
        display.value += ".";
    }

});


// 5. Operator Buttons

let plusButton = document.querySelector(".operator");
let minusButton = document.querySelector(".minus");
let multiplyButton = document.querySelector(".multiply");
let divideButton = document.querySelector(".divide");

plusButton.addEventListener("click", function() {
    setOperation("+");
});

minusButton.addEventListener("click", function() {
    setOperation("-");
});

multiplyButton.addEventListener("click", function() {
    setOperation("*");
});

divideButton.addEventListener("click", function() {
    setOperation("/");
});


// 6. Percentage Button
let percentButton = document.querySelector(".percent");

percentButton.addEventListener("click", function() {

    let currentNumber = Number(display.value);

    if (operator === "+" || operator === "-") {
        display.value = (firstNumber * currentNumber) / 100;
    }

    else {
        display.value = currentNumber / 100;
    }

    startNewNumber = false;

});

// 7. Calculate Function

function calculate(a, b, op) {

    if (op === "+") {
        return a + b;
    }

    else if (op === "-") {
        return a - b;
    }

    else if (op === "*") {
        return a * b;
    }

    else if (op === "/") {

        if (b === 0) {
            return "Cannot divide by zero";
        }

        return a / b;
    }

}


// 8. Set Operation Function

function setOperation(newOperator) {

    let currentNumber = Number(display.value);

    if (operator !== "" && !startNewNumber) {

        let result = calculate(
            firstNumber,
            currentNumber,
            operator
        );

        if (typeof result === "string") {
            display.value = result;
            return;
        }

        firstNumber = result;

    }

    else if (operator === "") {

        firstNumber = currentNumber;

    }

    // Consecutive operators: 10 + + 20
    // The latest operator replaces the previous one.
operator = newOperator;
display.value = newOperator;
startNewNumber = true;

}


// 9. Equal Button

let equalButton = document.querySelector(".equal");

equalButton.addEventListener("click", function() {

    if (operator === "" || startNewNumber) return;

    let secondNumber = Number(display.value);

    let result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    display.value = result;

    if (typeof result !== "string") {
        firstNumber = result;
    }

    operator = "";
    startNewNumber = true;

});


// 10. Keyboard Support

document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {

        if (startNewNumber) {
            display.value = event.key;
            startNewNumber = false;
        } else {
            display.value += event.key;
        }

    }
    else if (event.key === "%")
   {
    percentButton.click();
    }

    else if (event.key === "+") 
    {
        plusButton.click();
    }

    else if (event.key === "-")
    {
        minusButton.click();
    }

    else if (event.key === "*") 
    {
        multiplyButton.click();
    }

    else if (event.key === "/") 
    {
        event.preventDefault();
        divideButton.click();
    }

    else if (event.key === "Enter" || event.key === "=")
    {
        event.preventDefault();
        equalButton.click();
    }

    else if (event.key === "Backspace")
    {
        deleteButton.click();
    }

    else if (event.key === "Escape")     
    {
        clearButton.click();
    }

    else if (event.key === ".") 
    {
        decimalButton.click();
    }

});
