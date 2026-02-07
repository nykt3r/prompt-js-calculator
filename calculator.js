const sum = (a, b) => a + b;
const res = (a, b) => a - b;
const mul = (a, b) => a * b;
const div = (a, b) => a / b;

const getValues = function () {
    const num1 = Number(prompt('Insert first value'));
    const num2 = Number(prompt('Insert second value'));
    if (Number.isNaN(num1) || Number.isNaN(num2)) {
            alert('Please insert valid numbers');
            return null;
        }
    return {a:num1, b:num2};
}

alert('Welcome to JS Calculator');
const option = prompt('Choose: 1 SUM, 2 RES, 3 MUL, 4 DIV');

let result;

switch(option) {
    case '1': {
        const values = getValues();
        if (!values) break;
        const { a, b } = values;
        alert('The result is: ' + sum(a, b));
        break;
    }
    case '2': {
        const values = getValues();
        if (!values) break;
        const { a, b } = values;
        alert('The result is: ' + res(a, b));
        break;
    }
    case '3': {
        const values = getValues();
        if (!values) break;
        const { a, b } = values;
        alert('The result is: ' + mul(a, b));
        break;
    }
    case '4': {
        const values = getValues();
        if (!values) break;
        const { a, b } = values;
        if (b === 0) {
            alert('Cannot divide by zero');
            break;
        }
        alert('The result is: ' + div(a, b));
        break;
    }
    default: {
        alert('Error, that is not an option');
    }
}