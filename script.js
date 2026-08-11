
const display = document.getElementById('display');


function appendNumber(number) {
    display.value += number;
}


function appendOperator(operator) {
  
    if (display.value === '') {
        return;
    }
    

    const lastChar = display.value[display.value.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        return;
    }
    
    display.value += operator;
}

function clearDisplay() {
    display.value = '';
}


function deleteLast() {
    display.value = display.value.slice(0, -1);
}


function calculate() {
    try {
   
        const result = eval(display.value);
        
      
        if (isFinite(result)) {
            display.value = result;
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        
        display.value = 'Error';
    }
}


document.addEventListener('keydown', function(event) {
    const key = event.key;
    

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    

    if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    }
    

    if (key === '.') {
        appendOperator(key);
    }
    

    if (key === 'Enter') {
        calculate();
    }

    
    if (key === 'Backspace') {
        deleteLast();
    }

    
    if (key === 'Escape') {
        clearDisplay();
    }
});
