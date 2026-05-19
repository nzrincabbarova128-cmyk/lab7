
const inputField = document.getElementById('user-input');
const actionButton = document.getElementById('show-btn');
const outputParagraph = document.getElementById('result-text');

actionButton.addEventListener('click', function() {
    const textValue = inputField.value;
    outputParagraph.textContent = textValue;
});