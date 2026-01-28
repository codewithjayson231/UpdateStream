// ===================================
// UpdateStream - Main JavaScript
// ===================================

// Sample news data (in production, this would come from markdown files or JSON)
const newsArticles = [
    {
        id: 1,
        title: "Federal Reserve Holds Interest Rates Steady at 5.5%",
        summary: "The Federal Reserve announced today that it will maintain its benchmark interest rate at 5.25-5.5%, citing cautious optimism about inflation trends while acknowledging ongoing economic uncertainties.",
        category: "finance",
        date: "2026-01-28",
        slug: "fed-interest-rates-jan-2026",
        source: "Federal Reserve",
        tags: ["monetary policy", "inflation", "economy"]
    },
    {
        id: 2,
        title: "New AI Safety Framework Proposed by International Coalition",
        summary: "A coalition of 15 nations unveiled a comprehensive AI safety framework aimed at establishing global standards for artificial intelligence development, deployment, and governance.",
        category: "tech",
        date: "2026-01-27",
        slug: "ai-safety-framework-2026",
        source: "Tech Policy Institute",
        tags: ["AI", "regulation", "technology"]
    },
    {
        id: 3,
        title: "Breakthrough in Cancer Immunotherapy Shows 78% Success Rate",
        summary: "Researchers at major medical centers report a significant advancement in personalized cancer immunotherapy, with early trials showing remarkable success rates in previously treatment-resistant cases.",
        category: "health",
        date: "2026-01-26",
        slug: "cancer-immunotherapy-breakthrough",
        source: "National Institutes of Health",
        tags: ["medical research", "cancer", "immunotherapy"]
    },
    {
        id: 4,
        title: "Climate Summit Reaches Historic Agreement on Carbon Reduction",
        summary: "World leaders at the Global Climate Summit have reached a binding agreement to reduce carbon emissions by 60% by 2035, with enforceable penalties for non-compliance.",
        category: "world",
        date: "2026-01-25",
        slug: "climate-summit-agreement-2026",
        source: "United Nations",
        tags: ["climate change", "environment", "international"]
    },
    {
        id: 5,
        title: "Quantum Computing Milestone: First 1000-Qubit Processor Unveiled",
        summary: "Tech giant announces the successful development and testing of the world's first 1000-qubit quantum processor, marking a significant leap forward in quantum computing capabilities.",
        category: "tech",
        date: "2026-01-24",
        slug: "quantum-computing-1000-qubit",
        source: "TechCrunch",
        tags: ["quantum computing", "technology", "innovation"]
    },
    {
        id: 6,
        title: "Senate Passes Bipartisan Infrastructure Modernization Bill",
        summary: "The U.S. Senate has passed a comprehensive infrastructure bill with strong bipartisan support, allocating $500 billion for transportation, broadband, and green energy projects.",
        category: "politics",
        date: "2026-01-23",
        slug: "infrastructure-bill-passes-senate",
        source: "Congressional Record",
        tags: ["politics", "infrastructure", "bipartisan"]
    }
];

// DOM Elements
const newsGrid = document.getElementById('newsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderNewsCards(newsArticles);
    initializeCounters();
    setupEventListeners();
    setupMobileMenu();
    setupDropdowns();
});

// Render News Cards
function renderNewsCards(articles) {
    if (!newsGrid) return;
    
    newsGrid.innerHTML = articles.map(article => `
        <article class="news-card glass" data-category="${article.category}">
            <div class="news-meta">
                <span class="category-tag">${capitalizeFirst(article.category)}</span>
                <span class="news-date">${formatDate(article.date)}</span>
            </div>
            <h3>${article.title}</h3>
            <p class="news-summary">${article.summary}</p>
            <a href="article/${article.slug}.html" class="read-more">
                Read Full Article →
            </a>
        </article>
    `).join('');
    
    // Add entrance animation
    const cards = document.querySelectorAll('.news-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Search Functionality
function setupEventListeners() {
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

// Handle Search
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const filtered = newsArticles.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query))
    );
    renderNewsCards(filtered);
}

// Handle Filter
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter articles
    if (filter === 'all') {
        renderNewsCards(newsArticles);
    } else {
        const filtered = newsArticles.filter(article => article.category === filter);
        renderNewsCards(filtered);
    }
}

// Newsletter Submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // In production, this would send to your email service API
    console.log('Newsletter signup:', email);
    
    // Show success message
    alert('Thank you for subscribing! Check your inbox for confirmation.');
    e.target.reset();
    
    // For GitHub Pages static deployment, you can use:
    // - Formspree.io
    // - Netlify Forms
    // - EmailJS
    // Replace the form action with your chosen service
}

// Initialize Counters Animation
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for animation trigger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Mobile Menu
function setupMobileMenu() {
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
}

// Dropdown Menus
function setupDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (toggle && menu) {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                menu.style.opacity = menu.style.opacity === '1' ? '0' : '1';
                menu.style.visibility = menu.style.visibility === 'visible' ? 'hidden' : 'visible';
            });
        }
    });
}

// Utility Functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lazy Loading for Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add scroll behavior for navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    }
    
    lastScroll = currentScroll;
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { newsArticles, formatDate, capitalizeFirst };
}
