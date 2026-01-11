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

// Update every second
setInterval(updateDateTime, 1000);
updateDateTime();

// Set default date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;
dateInput.min = today; // Prevent selecting past dates

// Swap From and To stations
document.getElementById('swapBtn').addEventListener('click', function() {
    const fromInput = document.getElementById('from');
    const toInput = document.getElementById('to');
    const temp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = temp;
});

// Station data for autocomplete
const indianStations = [
    'CHENNAI EGMORE - MS',
    'COIMBATORE JN - CBE',
    'MGR CHENNAI CTL',
    'PERAMBUR',
    'BANGALORE CITY - SBC',
    'BANGALORE CANT - BNC',
    'NEW DELHI - NDLS',
    'OLD DELHI - DLI',
    'MUMBAI CENTRAL - BCT',
    'MUMBAI CST - CSMT',
    'HOWRAH JN - HWH',
    'SEALDAH - SDAH',
    'PUNE JN - PUNE',
    'AHMEDABAD JN - ADI',
    'JAIPUR - JP',
    'LUCKNOW - LKO',
    'KANPUR CENTRAL - CNB',
    'PATNA JN - PNBE',
    'BHOPAL JN - BPL',
    'INDORE JN BG - INDB',
    'HYDERABAD DECAN - HYB',
    'SECUNDERABAD JN - SC',
    'VIJAYAWADA JN - BZA',
    'VISAKHAPATNAM - VSKP',
    'THIRUVANANTHAPURAM CENTRAL - TVC',
    'ERNAKULAM JN - ERS',
    'KOZHIKODE - CLT',
    'MADURAI JN - MDU',
    'TRICHY JN - TPJ',
    'SALEM JN - SA',
    'TIRUPATI - TPTY',
    'NAGPUR - NGP',
    'NASHIK ROAD - NK',
    'SOLAPUR - SUR',
    'KOLHAPUR - KOP',
    'GOA - MADGAON - MAO',
    'MANGALORE CENTRAL - MAQ',
    'MYSORE JN - MYS',
    'HUBLI JN - UBL',
    'BELGAUM - BGM'
];

// Autocomplete functionality
function setupAutocomplete(inputElement) {
    let currentFocus = -1;
    
    inputElement.addEventListener('input', function() {
        const val = this.value.toLowerCase();
        closeAllLists();
        
        if (!val) return false;
        
        currentFocus = -1;
        const listDiv = document.createElement('div');
        listDiv.setAttribute('id', this.id + '-autocomplete-list');
        listDiv.setAttribute('class', 'autocomplete-items');
        this.parentNode.appendChild(listDiv);
        
        const matches = indianStations.filter(station => 
            station.toLowerCase().includes(val)
        ).slice(0, 10);
        
        matches.forEach(station => {
            const itemDiv = document.createElement('div');
            const startIndex = station.toLowerCase().indexOf(val);
            itemDiv.innerHTML = station.substr(0, startIndex) + 
                '<strong>' + station.substr(startIndex, val.length) + '</strong>' + 
                station.substr(startIndex + val.length);
            itemDiv.innerHTML += '<input type="hidden" value="' + station + '">';
            
            itemDiv.addEventListener('click', function() {
                inputElement.value = this.getElementsByTagName('input')[0].value;
                closeAllLists();
            });
            
            listDiv.appendChild(itemDiv);
        });
    });
    
    inputElement.addEventListener('keydown', function(e) {
        let list = document.getElementById(this.id + '-autocomplete-list');
        if (list) list = list.getElementsByTagName('div');
        
        if (e.keyCode === 40) { // Down arrow
            currentFocus++;
            addActive(list);
        } else if (e.keyCode === 38) { // Up arrow
            currentFocus--;
            addActive(list);
        } else if (e.keyCode === 13) { // Enter
            e.preventDefault();
            if (currentFocus > -1 && list) {
                list[currentFocus].click();
            }
        }
    });
    
    function addActive(list) {
        if (!list) return false;
        removeActive(list);
        if (currentFocus >= list.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = list.length - 1;
        list[currentFocus].classList.add('autocomplete-active');
    }
    
    function removeActive(list) {
        for (let i = 0; i < list.length; i++) {
            list[i].classList.remove('autocomplete-active');
        }
    }
    
    function closeAllLists(element) {
        const items = document.getElementsByClassName('autocomplete-items');
        for (let i = 0; i < items.length; i++) {
            if (element !== items[i] && element !== inputElement) {
                items[i].parentNode.removeChild(items[i]);
            }
        }
    }
    
    document.addEventListener('click', function(e) {
        closeAllLists(e.target);
    });
}

setupAutocomplete(document.getElementById('from'));
setupAutocomplete(document.getElementById('to'));

// Form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const classType = document.getElementById('class').value;
    const quota = document.getElementById('quota').value;
    
    if (!from || !to) {
        alert('Please enter both source and destination stations');
        return;
    }
    
    if (from === to) {
        alert('Source and destination stations cannot be the same');
        return;
    }
    
    // Store search data in sessionStorage
    sessionStorage.setItem('searchData', JSON.stringify({
        from: from,
        to: to,
        date: date,
        class: classType,
        quota: quota
    }));
    
    // Redirect to train list page
    window.location.href = 'train-list.html';
});

// Add CSS for autocomplete dynamically
const style = document.createElement('style');
style.textContent = `
    .autocomplete-items {
        position: absolute;
        border: 1px solid #d4d4d4;
        border-top: none;
        z-index: 99;
        top: 100%;
        left: 0;
        right: 0;
        background-color: white;
        max-height: 300px;
        overflow-y: auto;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .autocomplete-items div {
        padding: 10px;
        cursor: pointer;
        background-color: #fff;
        border-bottom: 1px solid #d4d4d4;
    }
    
    .autocomplete-items div:hover {
        background-color: #e9e9e9;
    }
    
    .autocomplete-active {
        background-color: #1c3a5c !important;
        color: white;
    }
    
    .form-group {
        position: relative;
    }
`;
document.head.appendChild(style);

// Chat assistant animation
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

// Service cards click handlers
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const service = this.querySelector('h3').textContent;
        alert(`${service} service\n\nThis feature will be available in the full version.`);
    });
});

// Checkbox interactions
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            console.log(`${this.id} selected`);
        }
    });
});
