/**
 * Analytics & Tracking Template
 * Copy this file to analytics.js and add your tracking IDs
 */

// ============================================
// GOOGLE ANALYTICS 4 (Recommended)
// ============================================
// 1. Sign up at: https://analytics.google.com
// 2. Create property and get Measurement ID (G-XXXXXXXXXX)
// 3. Replace 'G-XXXXXXXXXX' below with your actual ID
// 4. Uncomment the code below

/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX'); // Replace with your Measurement ID

// Track custom events
function trackEvent(eventName, eventParams) {
    gtag('event', eventName, eventParams);
}

// Track page views
function trackPageView(pagePath) {
    gtag('event', 'page_view', {
        page_path: pagePath
    });
}

// Track button clicks
function trackButtonClick(buttonName) {
    gtag('event', 'button_click', {
        button_name: buttonName
    });
}
*/

// ============================================
// VISITOR COUNTER (CountAPI)
// ============================================
// Free, no signup required
// Uncomment to use:

/*
async function updateVisitorCount() {
    try {
        const namespace = 'ai-learning-hub'; // Change this
        const key = 'visits';
        
        const response = await fetch(`https://api.countapi.xyz/hit/${namespace}/${key}`);
        const data = await response.json();
        
        const counterElement = document.getElementById('visitor-count');
        if (counterElement) {
            counterElement.textContent = data.value.toLocaleString();
        }
    } catch (error) {
        console.error('Error fetching visitor count:', error);
    }
}

// Call on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateVisitorCount);
} else {
    updateVisitorCount();
}
*/

// ============================================
// PAGE VIEW TRACKER
// ============================================
// Track which pages are most popular

/*
function trackPageView() {
    const pagePath = window.location.pathname;
    const pageTitle = document.title;
    
    // Store in localStorage for simple tracking
    const pageViews = JSON.parse(localStorage.getItem('pageViews') || '{}');
    pageViews[pagePath] = (pageViews[pagePath] || 0) + 1;
    localStorage.setItem('pageViews', JSON.stringify(pageViews));
    
    // Send to your analytics service
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: pageTitle,
            page_path: pagePath
        });
    }
}

// Call on page load
trackPageView();
*/

// ============================================
// ENGAGEMENT TRACKING
// ============================================
// Track how users interact with your content

/*
// Track time spent on page
let startTime = Date.now();

window.addEventListener('beforeunload', function() {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'time_on_page', {
            value: timeSpent,
            page_path: window.location.pathname
        });
    }
});

// Track scroll depth
let maxScroll = 0;

window.addEventListener('scroll', function() {
    const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );
    
    if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        
        // Track milestones
        if (maxScroll >= 25 && maxScroll < 50) {
            trackEvent('scroll_depth', { depth: '25%' });
        } else if (maxScroll >= 50 && maxScroll < 75) {
            trackEvent('scroll_depth', { depth: '50%' });
        } else if (maxScroll >= 75 && maxScroll < 100) {
            trackEvent('scroll_depth', { depth: '75%' });
        } else if (maxScroll >= 100) {
            trackEvent('scroll_depth', { depth: '100%' });
        }
    }
});

// Track link clicks
document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link) {
        const href = link.getAttribute('href');
        const text = link.textContent.trim();
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'link_click', {
                link_url: href,
                link_text: text
            });
        }
    }
});
*/

// ============================================
// EXPORT FUNCTIONS
// ============================================
// Make functions available globally

window.analytics = {
    // trackEvent: trackEvent,
    // trackPageView: trackPageView,
    // trackButtonClick: trackButtonClick
};