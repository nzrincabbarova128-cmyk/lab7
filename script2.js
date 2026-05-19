
const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');
const plusButton = document.getElementById('plus-btn');
const minusButton = document.getElementById('minus-btn');
const resultParagraph = document.getElementById('calc-result');

plusButton.addEventListener('click', function() {
    const firstNumber = Number(input1.value);
    const secondNumber = Number(input2.value);
    
    const sum = firstNumber + secondNumber;
    
    resultParagraph.textContent = "Nəticə: " + sum;
});

minusButton.addEventListener('click', function() {
    
    const firstNumber = Number(input1.value);
    const secondNumber = Number(input2.value);
    
    const difference = firstNumber - secondNumber;
    
    resultParagraph.textContent = "Nəticə: " + difference;
});