// Site Configuration
const CONFIG = {
    // Site Information
    siteTitle: "CrackStream",
    pageTitle: "Stream All Sports Events for Free",
    
    // Footer Configuration
    footer: {
        title: "CrackStream",
        showNavLinks: true,
        copyright: "© 2025 CrackStream. All rights reserved."
    },
    
    // Color Scheme
    colors: {
        primary: "#58A6FF",
        secondary: "#8B949E",
        hover: "#C9D1D9",
        textShadow: "rgba(88, 166, 255, 0.5)",
        overlayGradient: [
            { color: 'rgba(13, 17, 23, 0.3)', stop: '0%' },
            { color: 'rgba(13, 17, 23, 0.5)', stop: '50%' },
            { color: 'rgba(13, 17, 23, 0.85)', stop: '100%' }
        ]
    },
    
    // Live Indicator
    liveIndicator: {
        bg: "#DA3633",
        text: "#FFFFFF"
    },
    
    // Navigation Links
    navLinks: [
        "American Football",
        "Basketball",
        "Football",
        "Baseball",
        "Hockey",
        "Fight",
        "Racing",
        "Tennis"
    ]
};

// Generate CSS Variables
function generateCSSVariables() {
    const root = document.documentElement;
    const toKebab = str => str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    Object.entries(CONFIG.colors).forEach(([key, value]) => {
        const cssKey = key === 'overlayGradient' ? 'overlay' : toKebab(key);
        if (Array.isArray(value)) {
            const gradient = value.map(step => `${step.color} ${step.stop}`).join(', ');
            root.style.setProperty(`--color-${cssKey}`, `linear-gradient(to bottom, ${gradient})`);
        } else {
            root.style.setProperty(`--color-${cssKey}`, value);
        }
    });
    if (CONFIG.liveIndicator) {
        Object.entries(CONFIG.liveIndicator).forEach(([key, value]) => {
            const prop = `color-live-${key}`;
            root.style.setProperty(`--${prop}`, value);
        });
    }
}

// Initialize the config and navigation
document.addEventListener('DOMContentLoaded', () => {
    // Set page title
    document.title = CONFIG.pageTitle;
    
    // Set site title
    const siteTitleEl = document.querySelector('.site-title');
    if (siteTitleEl) {
        siteTitleEl.textContent = CONFIG.siteTitle;
    }
    
    // Set footer title
    const footerTitleEl = document.getElementById('footerTitle');
    if (footerTitleEl && CONFIG.footer && CONFIG.footer.title) {
        footerTitleEl.textContent = CONFIG.footer.title;
    }
    
    // Set footer copyright
    const footerCopyrightEl = document.getElementById('footerCopyright');
    if (footerCopyrightEl && CONFIG.footer && CONFIG.footer.copyright) {
        footerCopyrightEl.innerHTML = CONFIG.footer.copyright;
    }
    
    // Show/hide footer navigation
    const footerNav = document.getElementById('footerNav');
    if (footerNav && CONFIG.footer) {
        footerNav.style.display = CONFIG.footer.showNavLinks ? 'block' : 'none';
    }
    
    // Initialize navigation
    initNavigation();
    
    // Generate CSS variables
    generateCSSVariables();
});

// Initialize navigation
function initNavigation() {
    const navContainer = document.getElementById('navLinks');
    const footerNavContainer = document.querySelector('.footer-links');
    
    if (navContainer) {
        navContainer.innerHTML = '';
        CONFIG.navLinks.forEach(link => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `/category/${link.toLowerCase().replace(/\s+/g, '-')}`;
            a.className = 'ubuntu-medium';
            a.textContent = link;
            a.dataset.category = link.toLowerCase().replace(/\s+/g, '-');
            a.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-links a, .footer-links a').forEach(l => l.classList.remove('active'));
                a.classList.add('active');
                navigateTo(a.href);
            });
            li.appendChild(a);
            navContainer.appendChild(li);
        });
    }
    
    if (footerNavContainer && CONFIG.footer.showNavLinks) {
        footerNavContainer.innerHTML = '';
        CONFIG.navLinks.forEach(link => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `/category/${link.toLowerCase().replace(/\s+/g, '-')}`;
            a.className = 'ubuntu-medium';
            a.textContent = link;
            a.dataset.category = link.toLowerCase().replace(/\s+/g, '-');
            a.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-links a, .footer-links a').forEach(l => l.classList.remove('active'));
                a.classList.add('active');
                navigateTo(a.href);
            });
            li.appendChild(a);
            footerNavContainer.appendChild(li);
        });
    }
}

// Export the config
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}