
let timer = null; 

document.getElementById('start-timer').addEventListener('click', function () {
    if (timer !== null) return; 

    let timeLeft = 10 * 60; 
    const timerDisplay = document.getElementById('timer-display');
    const startBtn = this;

    startBtn.disabled = true; 

    timer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerDisplay.textContent = `Time remaining: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;
            timerDisplay.textContent = "Time's up! Enjoy your omelette!";
            alert('Timer finished!');
        }

        timeLeft--;
    }, 1000);
});



const checkboxes = document.querySelectorAll('#ingredients-list input[type="checkbox"]');

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const li = this.parentElement;
        if (this.checked) {
            li.style.textDecoration = 'line-through';
            li.style.color = '#888';
        } else {
            li.style.textDecoration = 'none';
            li.style.color = '#000';
        }
    });
});


document.getElementById('print-btn').addEventListener('click', function() {
    window.print();
});