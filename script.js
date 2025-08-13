document.addEventListener('DOMContentLoaded', function() {
    // --- Header and Footer Injection ---
    
    // Function to generate the header HTML
    function getHeaderHTML() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const links = [
            { name: 'Home', href: 'index.html' },
            { name: 'About Us', href: 'about.html' },
            { name: 'Services', href: 'services.html' },
            { name: 'Team', href: 'team.html' },
            { name: 'Insights', href: 'insights.html' },
            { name: 'Contact', href: 'contact.html' },
        ];
        
        const navLinks = links.map(link => {
            const activeClass = link.href === currentPath ? 'active' : '';
            return `<a href="${link.href}" class="header-link ${activeClass} text-gray-600 hover:text-accent-600 transition-colors duration-200 px-3 py-2 rounded-md font-medium">${link.name}</a>`;
        }).join('');

        return `
            <div class="bg-neutral-50 shadow-sm sticky top-0 z-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between items-center py-4 md:py-6">
                        <div class="flex-shrink-0 flex items-center">
                            <a href="index.html" class="flex items-center">
                                <img src="Large Logo.png" alt="Dr. [Doctor's Name] Logo" class="h-8 sm:h-20 mr-0">
                                <span class="text-2xl font-bold text-gray-800 leading-tight">
                                    Dr. [Doctor's Name]
                                    <span class="block text-sm text-gray-500 font-medium tracking-wide font-inter">Holistic Healing</span>
                                </span>
                            </a>
                        </div>
                        
                        <nav class="hidden md:flex items-center space-x-4">
                            ${navLinks}
                            <a href="appointment.html" class="btn-primary inline-flex items-center justify-center text-white font-semibold py-2 px-6 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl ml-4">
                                Book Appointment
                            </a>
                        </nav>
                        
                        <div class="md:hidden flex items-center">
                            <a href="appointment.html" class="btn-primary inline-flex items-center justify-center text-white font-semibold py-2 px-4 rounded-full shadow-md mr-4">
                                Book
                            </a>
                            <button id="mobile-menu-toggle" class="text-gray-500 hover:text-gray-900 focus:outline-none">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Function to generate the footer HTML
    function getFooterHTML() {
        const links = [
            { name: 'Home', href: 'index.html' },
            { name: 'About Us', href: 'about.html' },
            { name: 'Services', href: 'services.html' },
            { name: 'Insights', href: 'insights.html' },
            { name: 'Contact', href: 'contact.html' },
        ];
        
        const quickLinks = links.map(link => `<li><a href="${link.href}" class="hover:text-accent-600 transition-colors">${link.name}</a></li>`).join('');

        return `
            <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div class="md:flex md:justify-between">
                    <div class="mb-8 md:mb-0">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Contact Us</h3>
                        <p class="text-gray-600">
                            <span class="block">123 Health Ave, Wellness City, USA 12345</span>
                            <span class="block">Phone: (123) 456-7890</span>
                            <span class="block">Email: info@holistic-healing.com</span>
                        </p>
                    </div>
                    <div class="mb-8 md:mb-0">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Quick Links</h3>
                        <ul class="text-gray-600 space-y-1">
                            ${quickLinks}
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Connect</h3>
                        <div class="flex space-x-4">
                            <a href="#" class="text-gray-400 hover:text-accent-600 transition-colors">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M22.25 12.012c0-5.525-4.502-10.012-10.012-10.012S2.226 6.487 2.226 12.012c0 4.93 3.593 9.022 8.358 9.873v-6.994H7.873V12.01h2.711v-2.083c0-2.684 1.583-4.148 4.02-4.148 1.15 0 2.298.204 2.298.204V7.54h-1.42c-1.396 0-1.83.864-1.83 1.758v1.365h3.044l-.485 3.003h-2.559v6.994c4.765-.85 8.358-4.943 8.358-9.873z" />
                                </svg>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-accent-600 transition-colors">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M20.9 6.2a8.6 8.6 0 00-2.4-.7c-.8.8-1.7 1.4-2.8 1.9a1.1 1.1 0 01-1.1 0c-1.1-.5-2-.6-3-.6s-1.9 0-2.8.6a1.1 1.1 0 01-1.1 0c-.8-.5-1.7-1.1-2.4-1.9a8.6 8.6 0 00-2.4.7A10.8 10.8 0 002 12c0 2.2.8 4.3 2.4 5.9a10.8 10.8 0 005.9 2.4c.8-.8 1.7-1.4 2.8-1.9a1.1 1.1 0 011.1 0c1.1.5 2 .6 3 .6s1.9 0 2.8-.6a1.1 1.1 0 011.1 0c.8.5 1.7 1.1 2.4 1.9a10.8 10.8 0 002.4-5.9c0-2.2-.8-4.3-2.4-5.9z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="mt-8 border-t border-gray-200 pt-8 text-center">
                    <p class="text-sm text-gray-500">
                        &copy; 2024 Dr. [Doctor's Name]. All rights reserved.
                    </p>
                </div>
            </div>
        `;
    }

    // Load components into the page
    document.getElementById('main-header').innerHTML = getHeaderHTML();
    document.getElementById('main-footer').innerHTML = getFooterHTML();

    // --- Mobile Menu Toggle ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    
    // Create and inject the overlay
    const overlay = document.createElement('div');
    overlay.id = 'mobile-nav-overlay';
    overlay.className = 'mobile-nav-overlay';
    document.body.appendChild(overlay);

    // Get the nav element inside the drawer
    const mobileNav = mobileNavDrawer.querySelector('nav');
    const linksData = [
        { name: 'Home', href: 'index.html' },
        { name: 'About Us', href: 'about.html' },
        { name: 'Services', href: 'services.html' },
        { name: 'Team', href: 'team.html' },
        { name: 'Insights', href: 'insights.html' },
        { name: 'Contact', href: 'contact.html' },
        { name: 'Book Appointment', href: 'appointment.html' }, // Added for mobile drawer
    ];

    // Dynamically inject links into the mobile nav drawer
    mobileNav.innerHTML = linksData.map(link => {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const activeClass = link.href === currentPath ? 'active' : '';
        return `<a href="${link.href}" class="${activeClass}">${link.name}</a>`;
    }).join('');

    function closeMobileMenu() {
        mobileNavDrawer.classList.remove('mobile-nav-open');
        overlay.classList.remove('mobile-nav-overlay-visible');
        document.body.style.overflow = ''; // Restore body scrolling
    }

    function openMobileMenu() {
        mobileNavDrawer.classList.add('mobile-nav-open');
        overlay.classList.add('mobile-nav-overlay-visible');
        document.body.style.overflow = 'hidden'; // Disable body scrolling
    }

    mobileMenuToggle.addEventListener('click', () => {
        if (mobileNavDrawer.classList.contains('mobile-nav-open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Close menu when a link inside is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when overlay is clicked
    overlay.addEventListener('click', closeMobileMenu);
});

// --- New functionality for smooth page transitions and reveal effects ---

// Smooth reveal on scroll
const revealElements = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 100) {
            el.classList.add('visible');
        }
    });
});

// Smooth page transition effect
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
        // Only apply transition to internal links
        if (link.hostname === window.location.hostname && !link.href.includes('#')) {
            e.preventDefault();
            document.body.classList.add('fade-out');
            setTimeout(() => {
                window.location = link.href;
            }, 300); // Duration matches the transition time in CSS
        }
    });
});

// New listener to handle the fade-in effect on the new page
window.addEventListener('load', () => {
    document.body.classList.add('fade-in');
    // We add a slight delay to ensure the `fade-in` class is active
    // before we apply the `loaded` class to trigger the transition.
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 10);
});