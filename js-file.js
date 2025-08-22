const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {


    const input = display.value;

    //match input with regex .match() for number operator number
    const match = input.match(/^(\d+\.?\d*)([+\-*/])(\d+\.?\d*)$/);

    //if we did not get valid input
    if (!match) { 
        display.value = "Error";
        return; //exit if error
    }

    const input1 = +match[1];
    const operator = match[2];
    const input2 = +match[3];

    let result;
        if (operator === '+') {
            result = input1 + input2;
        } else if (operator === '-') {
            result = input1 - input2;
        } else if (operator === '*') {
            result = input1 * input2;
        } else if (operator === '/') {
            result = input1 / input2;
        } else {
            result = "Error";
        }

    display.value = result;
}