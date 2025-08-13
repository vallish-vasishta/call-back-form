// Call Back Form JavaScript
class CallbackForm {
    constructor() {
        this.form = document.getElementById('callback-form');
        this.submitBtn = document.getElementById('submit-btn');
        this.successMessage = document.getElementById('success-message');
        this.confirmationDetails = document.getElementById('confirmation-details');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setMinDate();
        this.loadBranding();
    }

    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Conditional logic for "Other" reason
        const reasonSelect = document.getElementById('reason');
        reasonSelect.addEventListener('change', (e) => this.handleReasonChange(e));
        
        // Real-time validation
        this.setupValidation();
        
        // Phone number formatting
        const phoneInput = document.getElementById('phone');
        phoneInput.addEventListener('input', (e) => this.formatPhoneNumber(e));
    }

    setMinDate() {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('callbackDate').min = today;
    }

    loadBranding() {
        // Load branding from configuration
        this.loadBrandingConfig();
    }

    loadBrandingConfig() {
        // This would typically load from a config file or API
        // For now, using default values that can be customized
        const branding = {
            title: 'Request a Call Back',
            subtitle: "We'll get back to you as soon as possible",
            primaryColor: '#2563eb',
            logo: 'placeholder-logo.png'
        };

        // Apply branding
        document.getElementById('form-title').textContent = branding.title;
        document.getElementById('form-subtitle').textContent = branding.subtitle;
        
        // Apply custom colors if needed
        if (branding.primaryColor) {
            document.documentElement.style.setProperty('--primary-color', branding.primaryColor);
        }
    }

    handleReasonChange(event) {
        const otherReasonGroup = document.getElementById('otherReasonGroup');
        const otherReasonInput = document.getElementById('otherReason');
        
        if (event.target.value === 'other') {
            otherReasonGroup.style.display = 'block';
            otherReasonInput.required = true;
        } else {
            otherReasonGroup.style.display = 'none';
            otherReasonInput.required = false;
            otherReasonInput.value = '';
        }
    }

    setupValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        this.clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation
        if (field.name === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            const cleanPhone = value.replace(/[\s\-\(\)]/g, '');
            if (!phoneRegex.test(cleanPhone)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Date validation
        if (field.type === 'date' && value) {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Please select a future date';
            }
        }

        // Apply error styling if invalid
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    formatPhoneNumber(event) {
        let value = event.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        
        event.target.value = value;
    }

    validateForm() {
        const fields = this.form.querySelectorAll('input, select, textarea');
        let isValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit(event) {
        event.preventDefault();

        if (!this.validateForm()) {
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Collect form data
            const formData = this.collectFormData();
            
            // Simulate API call (replace with actual endpoint)
            await this.submitFormData(formData);
            
            // Show success message
            this.showSuccessMessage(formData);
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showErrorMessage('An error occurred. Please try again.');
        } finally {
            this.setLoadingState(false);
        }
    }

    collectFormData() {
        const formData = new FormData(this.form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }

        // Add additional metadata
        data.submittedAt = new Date().toISOString();
        data.userAgent = navigator.userAgent;
        data.source = 'callback-form';

        return data;
    }

    async submitFormData(data) {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Here you would typically send data to your backend
        // Example:
        // const response = await fetch('/api/callback-requests', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(data)
        // });
        
        // if (!response.ok) {
        //     throw new Error('Failed to submit form');
        // }
        
        // For demo purposes, we'll just log the data
        console.log('Form data to be submitted:', data);
        
        // Store in localStorage for demo
        this.storeSubmission(data);
        
        return { success: true, id: Date.now() };
    }

    storeSubmission(data) {
        const submissions = JSON.parse(localStorage.getItem('callbackSubmissions') || '[]');
        submissions.push(data);
        localStorage.setItem('callbackSubmissions', JSON.stringify(submissions));
    }

    showSuccessMessage(data) {
        this.form.style.display = 'none';
        
        // Format confirmation details
        const details = `
Name: ${data.fullName}
Email: ${data.email}
Phone: ${data.phone}
Date: ${data.callbackDate}
Time: ${data.callbackTime}
Reason: ${data.reason === 'other' ? data.otherReason : data.reason}
        `.trim();
        
        this.confirmationDetails.textContent = details;
        this.successMessage.style.display = 'block';
        
        // Send acknowledgment email (in real implementation)
        this.sendAcknowledgmentEmail(data);
    }

    sendAcknowledgmentEmail(data) {
        // This would integrate with your email service
        // Example with EmailJS or similar service:
        console.log('Sending acknowledgment email to:', data.email);
        
        // EmailJS.send('service_id', 'template_id', {
        //     to_email: data.email,
        //     to_name: data.fullName,
        //     callback_date: data.callbackDate,
        //     callback_time: data.callbackTime,
        //     reason: data.reason
        // });
    }

    showErrorMessage(message) {
        // Create and show error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'background: #fef2f2; color: #dc2626; padding: 16px; border-radius: 8px; margin: 20px 0; text-align: center;';
        errorDiv.textContent = message;
        
        this.form.insertBefore(errorDiv, this.submitBtn);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    setLoadingState(loading) {
        if (loading) {
            this.submitBtn.classList.add('loading');
            this.submitBtn.disabled = true;
        } else {
            this.submitBtn.classList.remove('loading');
            this.submitBtn.disabled = false;
        }
    }
}

// Initialize form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CallbackForm();
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CallbackForm;
}
