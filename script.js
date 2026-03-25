/**
 * EduWiki - Mini Wiki Static Site
 * Interactive JavaScript functionalities
 */

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    initializeNewsletter();
    initializeScrollAnimation();
    initializeMobileMenu();
    highlightActiveNav();
});

/**
 * Search Functionality
 */
function initializeSearch() {
    const searchBtn = document.querySelector('button.material-symbols-outlined[innerText="search"]');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('Rechercher un article:');
            if (searchTerm && searchTerm.trim()) {
                performSearch(searchTerm);
            }
        });
    }
}

/**
 * Perform Search (redirect to articles page with query)
 */
function performSearch(query) {
    // In a real app, you'd filter articles by query
    console.log('Searching for:', query);
    
    // For now, redirect to articles page
    window.location.href = 'articles.html?search=' + encodeURIComponent(query);
}

/**
 * Newsletter Subscription
 */
function initializeNewsletter() {
    // Handle all newsletter subscription forms
    const newsletterForms = document.querySelectorAll('form');
    const newsletterInputs = document.querySelectorAll('input[type="email"]');
    
    newsletterInputs.forEach(input => {
        const submitBtn = input.nextElementSibling;
        
        if (submitBtn && submitBtn.classList.contains('material-symbols-outlined')) {
            submitBtn.addEventListener('click', function(e) {
                e.preventDefault();
                subscribeNewsletter(input);
            });
        }
        
        // Also allow Enter key
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeNewsletter(input);
            }
        });
    });
}

/**
 * Subscribe to Newsletter
 */
function subscribeNewsletter(emailInput) {
    const email = emailInput.value.trim();
    
    // Email validation
    if (!email || !isValidEmail(email)) {
        showNotification('Veuillez entrer une adresse e-mail valide', 'error');
        return;
    }
    
    // Simulate API call
    console.log('Subscribing email:', email);
    
    showNotification('✓ Inscription réussie! Merci de votre intérêt.', 'success');
    emailInput.value = '';
}

/**
 * Email Validation
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show Notification
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white font-bold shadow-lg fade-in z-50`;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981'; // Green
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444'; // Red
    } else {
        notification.style.backgroundColor = '#3b82f6'; // Blue
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transition = 'opacity 0.3s ease';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Scroll Animation - Fade in elements as they come into view
 */
function initializeScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe cards and sections
    document.querySelectorAll('.article-card, section').forEach(el => {
        if (!el.classList.contains('fade-in')) {
            observer.observe(el);
        }
    });
}

/**
 * Mobile Menu Toggle
 */
function initializeMobileMenu() {
    // Create mobile menu hamburger
    const nav = document.querySelector('nav');
    const navItems = document.querySelector('.hidden.md\\:flex');
    
    if (navItems && window.innerWidth < 768) {
        createMobileMenuButton();
    }
    
    // Recreate on resize
    window.addEventListener('resize', debounce(() => {
        if (window.innerWidth < 768) {
            if (!document.querySelector('.mobile-menu-btn')) {
                createMobileMenuButton();
            }
        } else {
            const mobileBtn = document.querySelector('.mobile-menu-btn');
            if (mobileBtn) mobileBtn.remove();
        }
    }, 250));
}

/**
 * Create Mobile Menu Button
 */
function createMobileMenuButton() {
    const nav = document.querySelector('nav');
    const navContainer = nav.querySelector('div');
    
    // Check if button already exists
    if (document.querySelector('.mobile-menu-btn')) return;
    
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn md:hidden material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer';
    menuBtn.textContent = 'menu';
    menuBtn.style.display = 'flex';
    menuBtn.style.alignItems = 'center';
    menuBtn.style.justifyContent = 'center';
    
    // Insert before the search button
    const searchBtn = nav.querySelector('button.material-symbols-outlined');
    if (searchBtn) {
        searchBtn.parentElement.insertBefore(menuBtn, searchBtn);
    }
    
    // Toggle menu on click
    menuBtn.addEventListener('click', toggleMobileMenu);
}

/**
 * Toggle Mobile Menu
 */
function toggleMobileMenu() {
    const navItems = document.querySelector('.hidden.md\\:flex');
    
    if (navItems) {
        navItems.classList.toggle('hidden');
        navItems.classList.toggle('flex');
        navItems.style.position = 'absolute';
        navItems.style.top = '100%';
        navItems.style.left = '0';
        navItems.style.right = '0';
        navItems.style.backgroundColor = 'var(--surface-container-low)';
        navItems.style.flexDirection = 'column';
        navItems.style.padding = '1rem';
        navItems.style.gap = '0.5rem';
    }
}

/**
 * Highlight Active Navigation Link
 */
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('nav-active');
            link.classList.remove('opacity-70', 'hover:opacity-100');
        } else {
            link.classList.remove('nav-active');
        }
    });
}

/**
 * Smooth Scroll to Top
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Add Scroll to Top Button
 */
function initializeScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'fixed bottom-4 right-4 p-3 rounded-full bg-primary text-white material-symbols-outlined hover:bg-primary-dark transition-all opacity-0 pointer-events-none';
    scrollBtn.textContent = 'arrow_upward';
    scrollBtn.style.zIndex = '40';
    scrollBtn.onclick = scrollToTop;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', debounce(() => {
        if (window.scrollY > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.pointerEvents = 'auto';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.pointerEvents = 'none';
        }
    }, 100));
}

/**
 * Debounce Helper
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Initialize Scroll to Top Button
 */
initializeScrollToTopButton();

/**
 * Keyboard Shortcuts
 */
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K = Search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchBtn = document.querySelector('button.material-symbols-outlined[innerText="search"]');
        if (searchBtn) searchBtn.click();
    }
    
    // Ctrl/Cmd + H = Home
    if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        window.location.href = 'index.html';
    }
});

/**
 * Print Friendly Styling
 */
window.addEventListener('beforeprint', function() {
    document.querySelectorAll('nav, footer').forEach(el => {
        el.style.display = 'none';
    });
});

window.addEventListener('afterprint', function() {
    document.querySelectorAll('nav, footer').forEach(el => {
        el.style.display = '';
    });
});

/**
 * Analytics Tracking (Optional - for page views)
 */
function trackPageView() {
    const page = window.location.pathname;
    console.log('Page view:', page);
    // You can send this to a backend service
}

trackPageView();

/**
 * Export functions for external use
 */
window.EduWiki = {
    search: performSearch,
    subscribe: subscribeNewsletter,
    scrollToTop: scrollToTop,
    notify: showNotification
};
