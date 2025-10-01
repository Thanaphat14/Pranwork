document.addEventListener('DOMContentLoaded', () => {
    const newsCarousel = document.getElementById('newsCarousel');
    const newsCards = document.querySelectorAll('.news-card');
    const paginationDotsContainer = document.getElementById('paginationDots');
    const cardsPerPage = 2; // Number of cards to show per slide
    let currentIndex = 0;
    let autoSlideInterval;

    if (!newsCarousel || newsCards.length === 0 || !paginationDotsContainer) {
        console.error("News carousel elements not found.");
        return;
    }

    const totalSlides = Math.ceil(newsCards.length / cardsPerPage);

    // Create pagination dots dynamically
    paginationDotsContainer.innerHTML = ''; // Clear existing dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.addEventListener('click', () => goToSlide(i));
        paginationDotsContainer.appendChild(dot);
    }
    const paginationDots = paginationDotsContainer.querySelectorAll('span');

    function updateCarousel() {
        const cardWidth = newsCards[0].offsetWidth + (parseFloat(getComputedStyle(newsCards[0]).marginRight) * 2);
        const offset = -currentIndex * (cardWidth * cardsPerPage / (cardsPerPage / 1)); 
        newsCarousel.style.transform = `translateX(${offset}px)`;

        paginationDots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex < 0) {
            currentIndex = totalSlides - 1;
        } else if (currentIndex >= totalSlides) {
            currentIndex = 0;
        }
        updateCarousel();
    }

    function nextSlide() {
        currentIndex++;
        if (currentIndex >= totalSlides) {
            currentIndex = 0; 
        }
        updateCarousel();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 3000); 
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Initial setup
    updateCarousel();
    startAutoSlide();

    // Pause auto-slide on hover
    newsCarousel.addEventListener('mouseenter', stopAutoSlide);
    newsCarousel.addEventListener('mouseleave', startAutoSlide);
});