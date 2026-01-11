// Update date and time
function updateDateTime() {
    const now = new Date();
    const options = { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    const dateTimeStr = now.toLocaleString('en-GB', options)
        .replace(/,/g, '')
        .replace(/(\d{2})-(\w+)-(\d{4})/, '$1-$2-$3');
    document.getElementById('dateTime').textContent = dateTimeStr.replace(/\s/, ' [') + ']';
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Load search data from sessionStorage
window.addEventListener('DOMContentLoaded', function() {
    const searchData = sessionStorage.getItem('searchData');
    if (searchData) {
        const data = JSON.parse(searchData);
        document.getElementById('fromSearch').value = data.from;
        document.getElementById('toSearch').value = data.to;
        document.getElementById('dateSearch').value = data.date;
        document.getElementById('classSearch').value = data.class;
        document.getElementById('quotaSearch').value = data.quota;
        
        // Update results title
        const date = new Date(data.date);
        const dateStr = date.toLocaleDateString('en-GB', { 
            weekday: 'short', 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
        document.getElementById('resultsTitle').textContent = 
            `21 Results for ${data.from} ➜ ${data.to} | ${dateStr}`;
    }
});

// Swap stations
document.querySelector('.swap-small-btn').addEventListener('click', function() {
    const fromInput = document.getElementById('fromSearch');
    const toInput = document.getElementById('toSearch');
    const temp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = temp;
});

// Modify search button
document.querySelector('.modify-search-btn').addEventListener('click', function() {
    const from = document.getElementById('fromSearch').value;
    const to = document.getElementById('toSearch').value;
    const date = document.getElementById('dateSearch').value;
    const classType = document.getElementById('classSearch').value;
    const quota = document.getElementById('quotaSearch').value;
    
    if (!from || !to) {
        alert('Please enter both source and destination stations');
        return;
    }
    
    // Update search data
    sessionStorage.setItem('searchData', JSON.stringify({
        from: from,
        to: to,
        date: date,
        class: classType,
        quota: quota
    }));
    
    // Reload page with new search
    location.reload();
});

// Reset filters
document.querySelector('.reset-filters').addEventListener('click', function() {
    const checkboxes = document.querySelectorAll('.filters-sidebar input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = true);
    
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => slot.classList.add('active'));
});

// Select all functionality
document.querySelectorAll('.select-all').forEach(button => {
    button.addEventListener('click', function() {
        const section = this.closest('.filter-section');
        const checkboxes = section.querySelectorAll('input[type="checkbox"]');
        const allChecked = Array.from(checkboxes).every(cb => cb.checked);
        
        checkboxes.forEach(cb => cb.checked = !allChecked);
        this.textContent = allChecked ? 'Select All' : 'Deselect All';
    });
});

// Time slot selection
document.querySelectorAll('.time-slot').forEach(slot => {
    slot.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});

// Sort options
document.querySelectorAll('.sort-btn').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.sort-btn').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
    });
});

// Day navigation
const dayNavButtons = document.querySelectorAll('.day-nav-btn');
dayNavButtons.forEach(button => {
    button.addEventListener('click', function() {
        const dateInput = document.getElementById('dateSearch');
        const currentDate = new Date(dateInput.value);
        
        if (this.textContent.includes('Previous')) {
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        dateInput.value = currentDate.toISOString().split('T')[0];
        
        // Update search data and reload
        const searchData = JSON.parse(sessionStorage.getItem('searchData'));
        searchData.date = dateInput.value;
        sessionStorage.setItem('searchData', JSON.stringify(searchData));
        location.reload();
    });
});

// Book Now functionality
document.querySelectorAll('.book-now-btn').forEach(button => {
    button.addEventListener('click', function() {
        const trainCard = this.closest('.train-card');
        const trainName = trainCard.querySelector('.train-name').textContent;
        alert(`Booking ticket for ${trainName}\n\nThis is a demo. In the actual IRCTC website, this would proceed to the booking page where you can select passengers and payment options.`);
    });
});

// Refresh availability
document.querySelectorAll('.refresh-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        icon.style.animation = 'spin 1s linear';
        
        setTimeout(() => {
            icon.style.animation = '';
            alert('Availability refreshed!\n\nThis is a demo. In the actual IRCTC website, this would fetch live seat availability from the server.');
        }, 1000);
    });
});

// Add spin animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Other dates functionality
document.querySelectorAll('.other-dates-btn').forEach(button => {
    button.addEventListener('click', function() {
        const trainCard = this.closest('.train-card');
        const trainName = trainCard.querySelector('.train-name').textContent;
        alert(`View availability for ${trainName} on other dates\n\nThis is a demo. In the actual IRCTC website, this would show a calendar view with availability for multiple dates.`);
    });
});

// Train schedule links
document.querySelectorAll('.schedule-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const trainName = this.closest('.train-card').querySelector('.train-name').textContent;
        alert(`Train Schedule for ${trainName}\n\nThis is a demo. In the actual IRCTC website, this would show the complete route with all stations, arrival and departure times.`);
    });
});

// Filter checkboxes functionality
document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        console.log(`Filter ${this.parentElement.textContent.trim()}: ${this.checked}`);
        // In a real application, this would filter the train list
    });
});

// Chat assistant
const chatAssistant = document.getElementById('chatAssistant');
chatAssistant.addEventListener('click', function() {
    alert('DISHA - Your Digital Interaction to Seek Help Anytime!\n\nThis is a demo. In the actual IRCTC website, this opens the AI chatbot for assistance.');
});

// Animate chat assistant
let scale = 1;
let growing = true;
setInterval(() => {
    if (growing) {
        scale += 0.01;
        if (scale >= 1.1) growing = false;
    } else {
        scale -= 0.01;
        if (scale <= 1) growing = true;
    }
    chatAssistant.style.transform = `scale(${scale})`;
}, 50);

// Set minimum date for date picker
const dateSearch = document.getElementById('dateSearch');
const today = new Date().toISOString().split('T')[0];
dateSearch.min = today;
