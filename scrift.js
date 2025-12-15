// Load popup HTML once
fetch('popups/add-book-popup.html')
    .then(res => res.text())
    .then(html => {
        document.getElementById('popup-container').innerHTML = html;
    });

// Popup control
function openBookPopup() {
    document.getElementById('book-popup').classList.remove('hidden');
    document.getElementById('book-popup-overlay').classList.remove('hidden');
}

function closeBookPopup() {
    document.getElementById('book-popup').classList.add('hidden');
    document.getElementById('book-popup-overlay').classList.add('hidden');
}
