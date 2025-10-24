// Mo'Daily App - Main JavaScript functionality

class MoDailyApp {
    constructor() {
        this.currentQuoteIndex = 0;
        this.quotes = window.quotes || [];
        this.elements = {};
        this.animationTimeout = null;
        this.quoteHistory = []; // Track quote history for rewind functionality
        
        this.init();
    }

    init() {
        // Cache DOM elements
        this.cacheElements();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize the app
        this.setCurrentDate();
        this.loadDailyQuote();
        
        console.log('Mo\'Daily app initialized successfully!');
    }

    cacheElements() {
        this.elements = {
            currentDate: document.getElementById('currentDate'),
            quoteText: document.getElementById('quoteText'),
            quoteAuthor: document.getElementById('quoteAuthor'),
            shareBtn: document.getElementById('shareBtn'),
            rewindBtn: document.getElementById('rewindBtn'),
            newQuoteBtn: document.getElementById('newQuoteBtn'),
            subscriptionForm: document.getElementById('subscriptionForm'),
            emailInput: document.getElementById('email'),
            subscriptionSuccess: document.getElementById('subscriptionSuccess')
        };
    }

    setupEventListeners() {
        // New quote button
        if (this.elements.newQuoteBtn) {
            console.log('Mo\'Daily: New Quote button found, adding event listener');
            this.elements.newQuoteBtn.addEventListener('click', () => {
                console.log('Mo\'Daily: New Quote button clicked');
                this.loadRandomQuote();
            });
        } else {
            console.error('Mo\'Daily: New Quote button not found');
        }

        // Share button
        if (this.elements.shareBtn) {
            this.elements.shareBtn.addEventListener('click', () => {
                console.log('Mo\'Daily: Share button clicked');
                this.shareQuote();
            });
        }

        // Rewind button
        if (this.elements.rewindBtn) {
            console.log('Mo\'Daily: Rewind button found, adding event listener');
            this.elements.rewindBtn.addEventListener('click', () => {
                console.log('Mo\'Daily: Rewind button clicked');
                this.loadPreviousQuote();
            });
            // Initially disable rewind button since there's no previous quote
            this.updateRewindButtonState();
        } else {
            console.error('Mo\'Daily: Rewind button not found');
        }

        // Subscription form
        this.elements.subscriptionForm?.addEventListener('submit', (e) => {
            this.handleSubscription(e);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                this.loadRandomQuote();
            }
        });
    }

    setCurrentDate() {
        if (!this.elements.currentDate) return;

        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        
        const dateString = now.toLocaleDateString('en-US', options);
        this.elements.currentDate.textContent = dateString;
    }

    getDailyQuoteIndex() {
        // Generate a consistent daily index based on the current date
        const today = new Date();
        const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
        return dayOfYear % this.quotes.length;
    }

    loadDailyQuote() {
        if (this.quotes.length === 0) {
            this.showFallbackQuote();
            return;
        }

        const dailyIndex = this.getDailyQuoteIndex();
        this.currentQuoteIndex = dailyIndex;
        this.displayQuote(this.quotes[dailyIndex]);
    }

    loadRandomQuote() {
        console.log('Mo\'Daily: Loading random quote, quotes available:', this.quotes.length);
        
        if (this.quotes.length === 0) {
            console.log('Mo\'Daily: No quotes available, showing fallback');
            this.showFallbackQuote();
            return;
        }

        // Get a random index different from the current one
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * this.quotes.length);
        } while (randomIndex === this.currentQuoteIndex && this.quotes.length > 1);

        console.log('Mo\'Daily: Selected quote index:', randomIndex, 'Quote:', this.quotes[randomIndex]?.text?.substring(0, 50) + '...');
        
        this.currentQuoteIndex = randomIndex;
        this.displayQuote(this.quotes[randomIndex]);
    }

    displayQuote(quote, addToHistory = true) {
        if (!quote || !this.elements.quoteText || !this.elements.quoteAuthor) return;

        // Add to history (unless we're rewinding)
        if (addToHistory && this.quoteHistory.length > 0) {
            // Only add if it's different from the current quote
            const lastQuote = this.quoteHistory[this.quoteHistory.length - 1];
            if (lastQuote.index !== this.currentQuoteIndex) {
                this.quoteHistory.push({
                    index: this.currentQuoteIndex,
                    quote: this.quotes[this.currentQuoteIndex]
                });
            }
        } else if (addToHistory) {
            // First quote, add current to history
            this.quoteHistory.push({
                index: this.currentQuoteIndex,
                quote: this.quotes[this.currentQuoteIndex]
            });
        }

        // Limit history to last 10 quotes
        if (this.quoteHistory.length > 10) {
            this.quoteHistory.shift();
        }

        // Add loading state
        this.elements.quoteText.parentElement?.classList.add('loading');

        // Clear any existing animation timeout
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
        }

        // Fade out current quote
        this.elements.quoteText.style.opacity = '0';
        this.elements.quoteAuthor.style.opacity = '0';

        this.animationTimeout = setTimeout(() => {
            // Update content
            this.elements.quoteText.textContent = quote.text;
            this.elements.quoteAuthor.textContent = `— ${quote.author}`;

            // Fade in new quote
            this.elements.quoteText.style.opacity = '1';
            this.elements.quoteAuthor.style.opacity = '1';

            // Remove loading state
            this.elements.quoteText.parentElement?.classList.remove('loading');

            // Reset animation classes for entrance effect
            this.elements.quoteText.style.animation = 'none';
            this.elements.quoteAuthor.style.animation = 'none';
            
            // Trigger reflow
            this.elements.quoteText.offsetHeight;
            this.elements.quoteAuthor.offsetHeight;
            
            // Apply animation
            this.elements.quoteText.style.animation = 'fadeInUp 0.6s ease-out';
            this.elements.quoteAuthor.style.animation = 'fadeInUp 0.6s ease-out 0.1s both';

            // Update rewind button state
            this.updateRewindButtonState();

        }, 300);
    }

    showFallbackQuote() {
        const fallbackQuote = {
            text: "Welcome to Mo'Daily! Your daily motivation is loading...",
            author: "Mo'Daily Team"
        };
        this.displayQuote(fallbackQuote);
    }

    loadPreviousQuote() {
        console.log('Mo\'Daily: Loading previous quote, history length:', this.quoteHistory.length);
        
        if (this.quoteHistory.length === 0) {
            console.log('Mo\'Daily: No previous quotes available');
            return;
        }

        // Get the previous quote from history
        const previousQuote = this.quoteHistory.pop();
        
        if (previousQuote) {
            console.log('Mo\'Daily: Loading previous quote:', previousQuote.quote.text.substring(0, 50) + '...');
            
            // Update current index and display the quote without adding to history
            this.currentQuoteIndex = previousQuote.index;
            this.displayQuote(previousQuote.quote, false);
        }
        
        // Update rewind button state
        this.updateRewindButtonState();
    }

    updateRewindButtonState() {
        if (!this.elements.rewindBtn) return;
        
        const hasHistory = this.quoteHistory.length > 0;
        this.elements.rewindBtn.disabled = !hasHistory;
        
        if (hasHistory) {
            this.elements.rewindBtn.classList.remove('disabled');
            this.elements.rewindBtn.title = 'Go to previous quote';
        } else {
            this.elements.rewindBtn.classList.add('disabled');
            this.elements.rewindBtn.title = 'No previous quotes available';
        }
    }

    async shareQuote() {
        const quote = this.quotes[this.currentQuoteIndex];
        if (!quote) return;

        const shareText = `"${quote.text}" — ${quote.author}`;
        const shareUrl = window.location.href;

        // Try to use the Web Share API if available
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Mo\'Daily - Daily Motivation',
                    text: shareText,
                    url: shareUrl
                });
                return;
            } catch (err) {
                console.log('Web Share API not supported or canceled');
            }
        }

        // Fallback: Copy to clipboard
        try {
            await navigator.clipboard.writeText(`${shareText}\n\nGet your daily motivation at ${shareUrl}`);
            this.showShareFeedback('Quote copied to clipboard!');
        } catch (err) {
            // Final fallback: Show share options
            this.showShareOptions(shareText, shareUrl);
        }
    }

    showShareFeedback(message) {
        // Create and show a temporary feedback element
        const feedback = document.createElement('div');
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-secondary);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(feedback);

        setTimeout(() => {
            feedback.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => {
                document.body.removeChild(feedback);
            }, 300);
        }, 2000);
    }

    showShareOptions(text, url) {
        const encodedText = encodeURIComponent(text);
        const encodedUrl = encodeURIComponent(url);

        // Create share options modal (simplified approach)
        const shareLinks = [
            { name: 'Twitter', url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}` },
            { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}` },
            { name: 'LinkedIn', url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` }
        ];

        // For now, just open Twitter share
        window.open(shareLinks[0].url, '_blank', 'width=600,height=400');
    }

    async handleSubscription(e) {
        e.preventDefault();

        const email = this.elements.emailInput?.value?.trim();
        if (!email) return;

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showSubscriptionError('Please enter a valid email address');
            return;
        }

        // Disable form during submission
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn?.textContent;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Subscribing...';
        }

        try {
            // Submit to Netlify Forms
            const formData = new FormData(e.target);
            
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });

            if (response.ok) {
                // Show success message
                this.showSubscriptionSuccess();
                console.log('Mo\'Daily: Subscription successful for:', email);
            } else {
                throw new Error('Subscription failed');
            }
            
        } catch (error) {
            console.error('Subscription error:', error);
            this.showSubscriptionError('Something went wrong. Please try again.');
        } finally {
            // Re-enable form
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }
    }

    showSubscriptionSuccess() {
        if (this.elements.subscriptionForm && this.elements.subscriptionSuccess) {
            this.elements.subscriptionForm.style.display = 'none';
            this.elements.subscriptionSuccess.style.display = 'block';
            this.elements.subscriptionSuccess.style.animation = 'fadeInUp 0.6s ease-out';
        }
    }

    showSubscriptionError(message) {
        // Create error message element if it doesn't exist
        let errorElement = document.getElementById('subscription-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.id = 'subscription-error';
            errorElement.style.cssText = `
                color: #dc3545;
                font-size: 0.875rem;
                margin-top: 8px;
                text-align: center;
                padding: 8px;
                background: #f8d7da;
                border-radius: 4px;
                border: 1px solid #f5c6cb;
            `;
            this.elements.subscriptionForm?.appendChild(errorElement);
        }

        errorElement.textContent = message;
        errorElement.style.display = 'block';

        // Hide error after 5 seconds
        setTimeout(() => {
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }, 5000);
    }

    // Utility method to get current quote for external access
    getCurrentQuote() {
        return this.quotes[this.currentQuoteIndex] || null;
    }

    // Method to manually set a quote by index
    setQuote(index) {
        if (index >= 0 && index < this.quotes.length) {
            this.currentQuoteIndex = index;
            this.displayQuote(this.quotes[index]);
        }
    }
}

// Additional animations for share feedback
const additionalStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all scripts are loaded
    setTimeout(() => {
        // Make sure quotes are loaded before initializing
        if (typeof quotes === 'undefined' || !window.quotes) {
            console.error('Quotes not loaded. Please ensure quotes.js is included.');
            console.log('Window quotes:', window.quotes);
            console.log('Global quotes:', typeof quotes !== 'undefined' ? quotes : 'undefined');
            return;
        }

        console.log('Mo\'Daily: Starting initialization with', quotes.length, 'quotes loaded');
        
        // Initialize the Mo'Daily app
        window.moDailyApp = new MoDailyApp();
    }, 100);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MoDailyApp;
}