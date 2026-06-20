window.addEventListener('DOMContentLoaded', () => {
    const paintPlate = document.getElementById('paintPlate');
    const textInput = document.getElementById('textInput');
    const displayName = document.getElementById('displayName');
    
    // Trigger entrance animation
    if (paintPlate) {
        paintPlate.classList.add('animate-in');
    }

    // Update the vertical text in real-time as you type
    if (textInput && displayName) {
        textInput.addEventListener('input', (e) => {
            let inputValue = e.target.value;
            
            if (inputValue.trim() === "") {
                displayName.textContent = "TYPE"; /* Default text if box is empty */
            } else {
                displayName.textContent = inputValue;
            }
        });
    }
});