function calculate() {
    const n1 = Number(document.getElementById('num1').value);
    const n2 = Number(document.getElementById('num2').value);
    const op = document.getElementById('op').value;
    let result;

    if (n1 === 0 && document.getElementById('num1').value === "" ||
        n2 === 0 && document.getElementById('num2').value === "") {
        document.getElementById('result').innerText = "Please enter valid numbers";

    } else if (op === 'add') {
        result = n1 + n2;
        document.getElementById('result').innerText = "Result: " + result;

    } else if (op === 'sub') {
        result = n1 - n2;
        document.getElementById('result').innerText = "Result: " + result;

    } else if (op === 'mul') {
        result = n1 * n2;
        document.getElementById('result').innerText = "Result: " + result;

    } else if (op === 'division' && n2 === 0) {
        document.getElementById('result').innerText = "Error: Cannot divide by zero";

    } else if (op === 'division') {
        result = n1 / n2;
        document.getElementById('result').innerText = "Result: " + result;

    } else if (op === 'rem' && n2 === 0) {
        document.getElementById('result').innerText = "Error: Cannot divide by zero";

    } else if (op === 'rem') {
        result = n1 % n2;
        document.getElementById('result').innerText = "Result: " + result;
    }
}

function reset() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('op').value = "add";
    document.getElementById('result').innerText = "Result: ";
}