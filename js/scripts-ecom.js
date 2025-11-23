// Magnify Plugin
(function($) {
    $.fn.magnify = function(options) {
        const defaults = {
            speed: 100,
            timeout: -1,
            onZoomIn: null,
            onZoomOut: null
        };

        const settings = $.extend({}, defaults, options);

        return this.each(function() {
            const $image = $(this);
            const $lens = $('<div class="magnify-lens"></div>');
            const bigImageSrc = $image.data('magnify-src') || $image.attr('src');
            const $wrapper = $('<div class="magnify"></div>');
            let imageOffset, imageWidth, imageHeight;

            // Load big image
            const $bigImage = $('<img>', {
                src: bigImageSrc,
                css: { display: 'none' }
            }).on('load', function() {
                const bigWidth = this.width;
                const bigHeight = this.height;

                // Wrap image and add lens
                $image.wrap($wrapper);
                $lens.insertBefore($image);

                function updateImageInfo() {
                    imageOffset = $image.offset();
                    imageWidth = $image.width();
                    imageHeight = $image.height();
                }

                // Handle mouse movement
                $image.on('mousemove touchmove', function(e) {
                    e.preventDefault();
                    updateImageInfo();
                    
                    const mouseX = e.type === 'mousemove' ? 
                        e.pageX - imageOffset.left : 
                        e.touches[0].pageX - imageOffset.left;
                    const mouseY = e.type === 'mousemove' ? 
                        e.pageY - imageOffset.top : 
                        e.touches[0].pageY - imageOffset.top;

                    const ratioX = bigWidth / imageWidth;
                    const ratioY = bigHeight / imageHeight;

                    // Boundary checking
                    const lensWidth = $lens.width();
                    const lensHeight = $lens.height();
                    
                    const maxX = imageWidth - lensWidth;
                    const maxY = imageHeight - lensHeight;
                    
                    const lensX = Math.min(Math.max(mouseX - lensWidth/2, 0), maxX);
                    const lensY = Math.min(Math.max(mouseY - lensHeight/2, 0), maxY);

                    $lens.css({
                        left: lensX,
                        top: lensY,
                        backgroundImage: `url(${bigImageSrc})`,
                        backgroundSize: `${imageWidth * ratioX}px ${imageHeight * ratioY}px`,
                        backgroundPosition: 
                            `${-mouseX * ratioX + lensWidth/2}px ${-mouseY * ratioY + lensHeight/2}px`
                    });
                });

                // Show/hide lens on hover/touch
                $image
                    .on('mouseenter touchstart', function() {
                        updateImageInfo();
                        $lens.fadeIn(settings.speed);
                        if (settings.onZoomIn) settings.onZoomIn.call(this);
                    })
                    .on('mouseleave touchend', function() {
                        $lens.fadeOut(settings.speed);
                        if (settings.onZoomOut) settings.onZoomOut.call(this);
                    });
            });
        });
    };
})(jQuery);

// Initialization
$(document).ready(function() {
    $('.zoom').magnify({
        speed: 200
    });
});

// Resize effect with debounce
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

const handleResize = () => {
    document.body.style.transform = 'scale(0.98)';
    setTimeout(() => {
        document.body.style.transform = 'scale(1)';
    }, 150);
};

window.addEventListener('resize', debounce(handleResize, 250));

// Menu effects
document.addEventListener('DOMContentLoaded', function() {
    const menu = document.querySelector('.menu');
    const logo = document.querySelector('.logo');
    
    if (menu && logo) {
        const updateLogoVisibility = () => {
            if (menu.classList.contains('uk-active')) {
                logo.style.opacity = '1';
            } else {
                logo.style.opacity = '0';
            }
        };

        // Initial check in case uk-active is applied on load
        updateLogoVisibility();

        // Observe changes to the uk-active class
        const observer = new MutationObserver(updateLogoVisibility);
        observer.observe(menu, { attributes: true, attributeFilter: ['class'] });
    }
});

// Lazyloaded images with UIKIT 3
UIkit.util.on(document, 'lazyload', function () {
  // Refresh the scroll position after images are loaded
  UIkit.update();
});
window.onload = function () {
  // Collect all images with uk-img attribute
  const lazyImages = document.querySelectorAll('img[uk-img]');

  // Function to load images sequentially
  function loadImagesSequentially(images, index = 0) {
    if (index >= images.length) return; // Stop if no more images

    const img = images[index];
    const dataSrc = img.getAttribute('data-src');

    if (dataSrc) {
      // Load the current image
      img.src = dataSrc;

      img.onload = img.onerror = () => {
        // After the current image loads, move to the next one
        loadImagesSequentially(images, index + 1);
      };
    } else {
      // Skip images without data-src and move to the next
      loadImagesSequentially(images, index + 1);
    }
  }

  // Start loading images sequentially
  loadImagesSequentially(lazyImages);
};
//Testimonials Modal
var md = new MobileDetect(window.navigator.userAgent);
if (!md.mobile()) {
	document.addEventListener('DOMContentLoaded', function() {
		const modalOverlay = document.getElementById('modalOverlay');
		const modalContent = modalOverlay.querySelector('.modal-content');

		// Add click handlers to all testimonial items
		document.querySelectorAll('.testimonial-item').forEach(item => {
			item.addEventListener('click', function(e) {
				// Prevent clicking on buttons from opening the modal
				if (e.target.tagName.toLowerCase() === 'button') {
					return;
				}

				// Clone the clicked testimonial
				const clone = this.cloneNode(true);

				// Clear and append to modal content
				modalContent.innerHTML = '';
				modalContent.appendChild(clone);

				// Show modal
				modalOverlay.classList.remove('closing');
				modalOverlay.classList.add('active');
				document.body.classList.add('modal-open');

				// Pause all animations
				document.querySelectorAll('.testimonial-row-content').forEach(row => {
					row.style.animationPlayState = 'paused';
				});
			});
		});

		// Close modal when clicking outside
		modalOverlay.addEventListener('click', function(e) {
			if (e.target === modalOverlay) {
				// Add closing class for smooth exit animation
				modalOverlay.classList.add('closing');

				// Wait for animation to complete before hiding
				setTimeout(() => {
					modalOverlay.classList.remove('active');
					modalOverlay.classList.remove('closing');
					document.body.classList.remove('modal-open');

					// Resume animations
					document.querySelectorAll('.testimonial-row-content').forEach(row => {
						row.style.animationPlayState = 'running';
					});
				}, 300);
			}
		});

		// Prevent modal close when clicking inside the modal content
		modalContent.addEventListener('click', function(e) {
			e.stopPropagation();
		});

		// Close on escape key
		document.addEventListener('keydown', function(e) {
			if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
				modalOverlay.click();
			}
		});
	});
}