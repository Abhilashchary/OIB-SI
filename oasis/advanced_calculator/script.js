document.addEventListener('DOMContentLoaded', () => {
    const inputDisplay = document.getElementById('input-display');
    const outputDisplay = document.getElementById('output-display');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '';
    let previousAnswer = 0;

    function handleButtonClick(value) {
        switch (value) {
            case 'clear':
                currentInput = '';
                outputDisplay.textContent = '0';
                break;
            case 'del':
                currentInput = currentInput.slice(0, -1);
                if (currentInput === '') outputDisplay.textContent = '0';
                break;
            case '=':
                try {
                    let expression = currentInput.replace(/x/g, '*').replace(/÷/g, '/').replace(/%/g, '/100*');
                    expression = expression.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');
                    expression = expression.replace(/√\((.*?)\)/g, (match, p1) => `Math.sqrt(${eval(p1)})`);

                    const result = eval(expression);
                    outputDisplay.textContent = formatResult(result);
                    previousAnswer = result;
                    currentInput = result.toString();
                } catch (e) {
                    outputDisplay.textContent = 'Error';
                    currentInput = '';
                }
                break;
            case 'ans':
                currentInput += previousAnswer;
                break;
            case 'toggle-sign':
                if (currentInput !== '' && currentInput !== '0') {
                    if (currentInput.startsWith('-')) {
                        currentInput = currentInput.substring(1);
                    } else {
                        currentInput = '-' + currentInput;
                    }
                }
                break;
            case 'sqrt':
                currentInput += '√';
                break;
            default:
                currentInput += value;
                break;
        }
        inputDisplay.textContent = currentInput;
    }

    // Event listener for mouse clicks on buttons
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            handleButtonClick(button.dataset.value);
        });
    });

    // Event listener for keyboard presses
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        let valueToPass = null;

        if (key >= '0' && key <= '9') {
            valueToPass = key;
        } else if (key === '.') {
            valueToPass = key;
        } else if (key === '+') {
            valueToPass = '+';
        } else if (key === '-') {
            valueToPass = '-';
        } else if (key === '*') {
            valueToPass = 'x';
        } else if (key === '/') {
            valueToPass = '÷';
        } else if (key === '%') {
            valueToPass = '%';
        } else if (key === '(') {
            valueToPass = '(';
        } else if (key === ')') {
            valueToPass = ')';
        } else if (key === 'Backspace') {
            valueToPass = 'del';
        } else if (key === 'Delete') {
            valueToPass = 'clear';
        } else if (key === 'Enter' || key === '=') {
            valueToPass = '=';
            event.preventDefault(); // Prevent default action (e.g., form submission)
        }

        if (valueToPass) {
            handleButtonClick(valueToPass);
        }
    });

    // Helper to format results
    function formatResult(result) {
        if (Number.isFinite(result) && Math.abs(result) > 1e10) {
            return result.toExponential(5);
        }
        if (Number.isFinite(result) && result.toString().length > 12) {
            return parseFloat(result.toFixed(8));
        }
        return result;
    }
});