// DOM Elements
const userProfile = document.getElementById('userProfile');
const profilePopup = document.getElementById('profilePopup');
const closePopup = document.getElementById('closePopup');

// Toggle Profile Popup
function toggleProfilePopup() {
    profilePopup.classList.toggle('show');
}

// Event Listeners
userProfile.addEventListener('click', toggleProfilePopup);
closePopup.addEventListener('click', toggleProfilePopup);

// Close popup when clicking outside
profilePopup.addEventListener('click', function(event) {
    if (event.target === profilePopup) {
        toggleProfilePopup();
    }
});

// Close popup with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && profilePopup.classList.contains('show')) {
        toggleProfilePopup();
    }
});

// Slider Functionality
let currentIndex = 0;
const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
const totalSlides = dots.length;
let slideInterval;

function moveToSlide(index) {
    currentIndex = index;
    if (slides) {
        slides.style.transform = `translateX(-${index * 100}%)`;
        updateDots();
    }
}

function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    moveToSlide(currentIndex);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 4000);
}

// Initialize slider
if (slides && dots.length > 0) {
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            moveToSlide(index);
        });
    });

    // Start automatic sliding
    startSlider();
}

// Make moveToSlide function globally available for dots
window.moveToSlide = moveToSlide;

// Initialize Chart
function initializeChart() {
    const ctx = document.getElementById('userChart');
    if (!ctx) return;

    try {
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Edi KB', 'Edi Pedia', 'Edi Design', 'Edi QB'],
                datasets: [{
                    data: [25, 25, 25, 25],
                    backgroundColor: ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2']
                }]
            },
            options: {
                responsive: true,
                plugins: { 
                    legend: { 
                        position: 'bottom' 
                    } 
                }
            }
        });
    } catch (error) {
        console.error('Error initializing chart:', error);
    }
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initialized successfully');
    initializeChart();
});