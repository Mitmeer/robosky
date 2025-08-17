// Modal Management
class ModalManager {
    constructor() {
        this.activeModal = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.initPhoneInput();
    }

    bindEvents() {
        // Open modal buttons
        document.querySelectorAll('[data-modal]').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = button.getAttribute('data-modal');
                this.openModal(modalId);
            });
        });

        // Close modal buttons
        document.querySelectorAll('[data-modal-close]').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = button.getAttribute('data-modal-close');
                this.closeModal(modalId);
            });
        });

        // Close modal on overlay click
        document.querySelectorAll('.modal__overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.closeActiveModal();
                }
            });
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activeModal) {
                this.closeActiveModal();
            }
        });

        // Form submission
        const phoneForm = document.getElementById('phoneForm');
        if (phoneForm) {
            phoneForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handlePhoneSubmit();
            });
        }
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId + 'Modal');
        if (modal) {
            this.closeActiveModal();
            modal.classList.add('modal--active');
            this.activeModal = modal;
            document.body.style.overflow = 'hidden';
            
            // Focus first input if exists
            const firstInput = modal.querySelector('input');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId + 'Modal');
        if (modal) {
            modal.classList.remove('modal--active');
            if (this.activeModal === modal) {
                this.activeModal = null;
            }
            document.body.style.overflow = '';
        }
    }

    closeActiveModal() {
        if (this.activeModal) {
            this.activeModal.classList.remove('modal--active');
            this.activeModal = null;
            document.body.style.overflow = '';
        }
    }

    handlePhoneSubmit() {
        const phoneInput = document.querySelector('.modal__input');
        const phoneNumber = phoneInput.value.trim();

        if (this.validatePhone(phoneNumber)) {
            // Simulate API call
            this.showLoadingState();
            
            setTimeout(() => {
                this.hideLoadingState();
                this.closeModal('phone');
                this.openModal('success');
                
                // Reset form
                phoneInput.value = '';
            }, 1500);
        } else {
            this.showError('Пожалуйста, введите корректный номер телефона');
        }
    }

    validatePhone(phone) {
        // Russian phone number validation
        const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
        return phoneRegex.test(phone);
    }

    showLoadingState() {
        const submitButton = document.querySelector('.modal__submit');
        if (submitButton) {
            submitButton.textContent = 'Отправляем...';
            submitButton.disabled = true;
        }
    }

    hideLoadingState() {
        const submitButton = document.querySelector('.modal__submit');
        if (submitButton) {
            submitButton.textContent = 'Отправить';
            submitButton.disabled = false;
        }
    }

    showError(message) {
        // Remove existing error
        this.hideError();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'modal__error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #dc3545;
            font-size: 14px;
            margin-top: 8px;
            text-align: center;
        `;
        
        const form = document.querySelector('.modal__form');
        if (form) {
            form.appendChild(errorDiv);
        }
    }

    hideError() {
        const existingError = document.querySelector('.modal__error');
        if (existingError) {
            existingError.remove();
        }
    }

    initPhoneInput() {
        const phoneInput = document.querySelector('.modal__input');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length > 0) {
                    if (value[0] === '7' || value[0] === '8') {
                        value = value.substring(1);
                    }
                    
                    if (value.length > 0) {
                        value = '+7 (' + value;
                        
                        if (value.length > 6) {
                            value = value.substring(0, 6) + ') ' + value.substring(6);
                        }
                        
                        if (value.length > 11) {
                            value = value.substring(0, 11) + '-' + value.substring(11);
                        }
                        
                        if (value.length > 14) {
                            value = value.substring(0, 14) + '-' + value.substring(14);
                        }
                        
                        if (value.length > 17) {
                            value = value.substring(0, 17);
                        }
                    }
                }
                
                e.target.value = value;
            });

            // Clear error on input
            phoneInput.addEventListener('input', () => {
                this.hideError();
            });
        }
    }
}

// Feature Card Toggle Functionality
class FeatureCardManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.querySelectorAll('.feature-card__toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleFeature(toggle);
            });
        });
    }

    toggleFeature(toggle) {
        const featureId = toggle.getAttribute('data-feature');
        const isActive = toggle.classList.contains('feature-card__toggle--active');
        
        if (isActive) {
            toggle.classList.remove('feature-card__toggle--active');
            toggle.querySelector('.feature-card__toggle-icon').style.transform = 'rotate(0deg)';
        } else {
            toggle.classList.add('feature-card__toggle--active');
            toggle.querySelector('.feature-card__toggle-icon').style.transform = 'rotate(180deg)';
        }
        
        // Store state in localStorage
        localStorage.setItem(`feature_${featureId}`, !isActive);
        
        // You can add additional logic here for enabling/disabling features
        console.log(`Feature ${featureId} ${!isActive ? 'enabled' : 'disabled'}`);
    }

    restoreFeatureStates() {
        document.querySelectorAll('.feature-card__toggle').forEach(toggle => {
            const featureId = toggle.getAttribute('data-feature');
            const isActive = localStorage.getItem(`feature_${featureId}`) === 'true';
            
            if (isActive) {
                toggle.classList.add('feature-card__toggle--active');
                toggle.querySelector('.feature-card__toggle-icon').style.transform = 'rotate(180deg)';
            }
        });
    }
}

// Smooth Scrolling for Navigation Links
class SmoothScroller {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = 80; // Header height
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Header Scroll Effect
class HeaderScrollEffect {
    constructor() {
        this.header = document.querySelector('.header');
        this.lastScrollTop = 0;
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            this.header.classList.add('header--scrolled');
        } else {
            this.header.classList.remove('header--scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > this.lastScrollTop && scrollTop > 200) {
            this.header.style.transform = 'translateY(-100%)';
        } else {
            this.header.style.transform = 'translateY(0)';
        }
        
        this.lastScrollTop = scrollTop;
    }
}

// Form Validation Enhancement
class FormValidator {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const phoneInput = document.querySelector('.modal__input');
        if (phoneInput) {
            phoneInput.addEventListener('blur', () => {
                this.validatePhoneOnBlur(phoneInput);
            });
        }
    }

    validatePhoneOnBlur(input) {
        const value = input.value.trim();
        if (value && !this.isValidPhone(value)) {
            input.classList.add('modal__input--error');
        } else {
            input.classList.remove('modal__input--error');
        }
    }

    isValidPhone(phone) {
        const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
        return phoneRegex.test(phone);
    }
}

// Animation on Scroll
class ScrollAnimator {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.observeElements();
    }

    bindEvents() {
        window.addEventListener('scroll', () => {
            this.checkElements();
        });
    }

    observeElements() {
        const elements = document.querySelectorAll('.feature-card, .hero__content, .cta__content');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        elements.forEach(el => {
            observer.observe(el);
        });
    }

    checkElements() {
        const elements = document.querySelectorAll('.feature-card, .hero__content, .cta__content');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                el.classList.add('animate-in');
            }
        });
    }
}

// Initialize all managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modal manager
    const modalManager = new ModalManager();
    
    // Initialize feature card manager
    const featureManager = new FeatureCardManager();
    
    // Restore feature states from localStorage
    featureManager.restoreFeatureStates();
    
    // Initialize smooth scroller
    const smoothScroller = new SmoothScroller();
    
    // Initialize header scroll effect
    const headerEffect = new HeaderScrollEffect();
    
    // Initialize form validator
    const formValidator = new FormValidator();
    
    // Initialize scroll animator
    const scrollAnimator = new ScrollAnimator();
    
    // CSS styles are now in the main CSS file
});

// Add loading state for images
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading state
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, var(--color-white) 0%, var(--color-accent-bg) 100%);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: 'RoboSky';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-family: var(--font-family);
        font-size: 32px;
        font-weight: var(--font-weight-bold);
        color: var(--color-primary);
        z-index: 10000;
    }
`;
document.head.appendChild(loadingStyle);
