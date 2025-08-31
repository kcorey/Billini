document.addEventListener('DOMContentLoaded', function() {
    let timeLeft = 10;
    const progressFill = document.getElementById('progress-fill');
    const countdown = document.getElementById('countdown');
    
    // Initialize progress bar
    progressFill.style.width = '0%';
    
    const timer = setInterval(() => {
        timeLeft--;
        
        // Update progress bar (fills from 0% to 100% over 10 seconds)
        const progressPercent = ((10 - timeLeft) / 10) * 100;
        progressFill.style.width = progressPercent + '%';
        
        // Update countdown text
        if (timeLeft > 0) {
            countdown.textContent = `Redirecting in ${timeLeft} second${timeLeft === 1 ? '' : 's'}...`;
        } else {
            countdown.textContent = 'Redirecting now...';
        }
        
        // Redirect when time is up
        if (timeLeft <= 0) {
            clearInterval(timer);
            window.location.href = 'https://activities.stepituphr.com/Billini';
        }
    }, 1000);
    
    // Allow users to click to redirect immediately
    document.addEventListener('click', function() {
        clearInterval(timer);
        window.location.href = 'https://activities.stepituphr.com/Billini';
    });
    
    // Allow users to press any key to redirect immediately
    document.addEventListener('keydown', function() {
        clearInterval(timer);
        window.location.href = 'https://activities.stepituphr.com/Billini';
    });
});