
const counterDisplay = document.getElementById('counter-value');
const increaseButton = document.getElementById('increase-btn');
const decreaseButton = document.getElementById('decrease-btn');

var count = 0;

increaseButton.addEventListener('click', function() {
    
    count = count + 1; 

    counterDisplay.textContent = count;
});

decreaseButton.addEventListener('click', function() {
   
    count = count - 1;
    
    counterDisplay.textContent = count;
});