// Basic script to highlight the current day in the timetable
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().getDay(); // 0 (Sun) to 6 (Sat)
    
    // Day IDs in our HTML are day-1 (Mon) to day-5 (Fri)
    if (today >= 1 && today <= 5) {
        const currentDayRow = document.getElementById(`day-${today}`);
        if (currentDayRow) {
            // Add a subtle highlight class or style
            currentDayRow.style.background = 'rgba(255, 255, 255, 0.03)';
            
            // Highlight the day label
            const label = currentDayRow.querySelector('.day-label');
            if (label) {
                label.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.1)';
                label.style.border = '1px solid rgba(255, 255, 255, 0.2)';
            }
        }
    }
    
    // Add hover effects or other micro-interactions if needed
    const cards = document.querySelectorAll('.subject-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Optional: play sound or additional animation
        });
    });
});
