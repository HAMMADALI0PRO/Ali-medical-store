// Slideshow functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize slideshow
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all indicators
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Show the selected slide
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Function to show next slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Start slideshow with automatic transition every 3 seconds
    let slideshowInterval = setInterval(nextSlide, 3000);
    
    // Add click event to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            // Reset the interval when user manually changes slide
            clearInterval(slideshowInterval);
            showSlide(index);
            
            // Restart the slideshow
            slideshowInterval = setInterval(nextSlide, 3000);
        });
    });
    
    // Pause slideshow on hover
    const slideshowContainer = document.querySelector('.slideshow');
    slideshowContainer.addEventListener('mouseenter', () => {
        clearInterval(slideshowInterval);
    });
    
    // Resume slideshow when mouse leaves
    slideshowContainer.addEventListener('mouseleave', () => {
        slideshowInterval = setInterval(nextSlide, 3000);
    });
});