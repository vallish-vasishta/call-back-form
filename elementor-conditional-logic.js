// Elementor Form Conditional Logic for Call Back Form
// Add this code to your WordPress site's custom JavaScript or Elementor custom code section

jQuery(document).ready(function($) {
    'use strict';
    
    // Function to handle reason field change
    function handleReasonChange() {
        var reasonValue = $('#form-field-reason').val();
        var otherReasonField = $('.other-reason-field');
        
        if (reasonValue === 'other') {
            otherReasonField.addClass('show').slideDown(300);
            // Make the field required when visible
            otherReasonField.find('textarea').prop('required', true);
        } else {
            otherReasonField.removeClass('show').slideUp(300);
            // Remove required and clear value when hidden
            otherReasonField.find('textarea').prop('required', false).val('');
        }
    }
    
    // Function to set minimum date for callback date field
    function setMinDate() {
        var today = new Date().toISOString().split('T')[0];
        $('#form-field-callback_date').attr('min', today);
    }
    
    // Function to format phone number
    function formatPhoneNumber(input) {
        var value = input.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 3) {
                value = '(' + value;
            } else if (value.length <= 6) {
                value = '(' + value.slice(0, 3) + ') ' + value.slice(3);
            } else {
                value = '(' + value.slice(0, 3) + ') ' + value.slice(3, 6) + '-' + value.slice(6, 10);
            }
        }
        
        input.value = value;
    }
    
    // Function to validate form
    function validateForm() {
        var isValid = true;
        var requiredFields = $('.elementor-form input[required], .elementor-form select[required], .elementor-form textarea[required]');
        
        requiredFields.each(function() {
            var field = $(this);
            var value = field.val().trim();
            
            // Remove existing error styling
            field.removeClass('error');
            field.siblings('.error-message').remove();
            
            if (!value) {
                isValid = false;
                field.addClass('error');
                
                // Add error message
                var errorMessage = $('<div class="error-message" style="color: #ef4444; font-size: 14px; margin-top: 5px;">This field is required.</div>');
                field.after(errorMessage);
            }
            
            // Email validation
            if (field.attr('type') === 'email' && value) {
                var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    field.addClass('error');
                    
                    var emailError = $('<div class="error-message" style="color: #ef4444; font-size: 14px; margin-top: 5px;">Please enter a valid email address.</div>');
                    field.after(emailError);
                }
            }
            
            // Phone validation
            if (field.attr('name') === 'phone' && value) {
                var phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                var cleanPhone = value.replace(/[\s\-\(\)]/g, '');
                if (!phoneRegex.test(cleanPhone)) {
                    isValid = false;
                    field.addClass('error');
                    
                    var phoneError = $('<div class="error-message" style="color: #ef4444; font-size: 14px; margin-top: 5px;">Please enter a valid phone number.</div>');
                    field.after(phoneError);
                }
            }
            
            // Date validation
            if (field.attr('type') === 'date' && value) {
                var selectedDate = new Date(value);
                var today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    isValid = false;
                    field.addClass('error');
                    
                    var dateError = $('<div class="error-message" style="color: #ef4444; font-size: 14px; margin-top: 5px;">Please select a future date.</div>');
                    field.after(dateError);
                }
            }
        });
        
        return isValid;
    }
    
    // Function to handle form submission
    function handleFormSubmission(e) {
        if (!validateForm()) {
            e.preventDefault();
            return false;
        }
        
        // Show loading state
        var submitButton = $('.elementor-form .elementor-button');
        var originalText = submitButton.text();
        
        submitButton.prop('disabled', true).text('Sending...');
        
        // Reset button after form submission (success or error)
        setTimeout(function() {
            submitButton.prop('disabled', false).text(originalText);
        }, 3000);
    }
    
    // Initialize form functionality
    function initForm() {
        // Set minimum date for callback date field
        setMinDate();
        
        // Handle reason field change
        $('#form-field-reason').on('change', handleReasonChange);
        
        // Handle phone number formatting
        $('#form-field-phone').on('input', function() {
            formatPhoneNumber(this);
        });
        
        // Handle form submission
        $('.elementor-form').on('submit', handleFormSubmission);
        
        // Real-time validation on blur
        $('.elementor-form input, .elementor-form select, .elementor-form textarea').on('blur', function() {
            validateForm();
        });
        
        // Clear errors on input
        $('.elementor-form input, .elementor-form select, .elementor-form textarea').on('input', function() {
            $(this).removeClass('error');
            $(this).siblings('.error-message').remove();
        });
    }
    
    // Wait for Elementor form to be ready
    if (typeof elementorFrontend !== 'undefined') {
        elementorFrontend.hooks.addAction('frontend/element_ready/form.default', function($scope) {
            initForm();
        });
    } else {
        // Fallback if Elementor frontend is not available
        $(document).on('elementor/frontend/init', function() {
            elementorFrontend.hooks.addAction('frontend/element_ready/form.default', function($scope) {
                initForm();
            });
        });
    }
    
    // Alternative initialization for non-Elementor contexts
    if ($('.elementor-form').length > 0) {
        setTimeout(initForm, 1000);
    }
});

// Additional CSS for better form styling (add to Elementor custom CSS)
/*
.elementor-form .other-reason-field {
    display: none;
    transition: all 0.3s ease;
}

.elementor-form .other-reason-field.show {
    display: block;
}

.elementor-form input.error,
.elementor-form select.error,
.elementor-form textarea.error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
}

.elementor-form .error-message {
    color: #ef4444;
    font-size: 14px;
    margin-top: 5px;
    font-weight: 500;
}

.elementor-form .elementor-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .elementor-form .elementor-column {
        width: 100% !important;
    }
    
    .elementor-form .elementor-column + .elementor-column {
        margin-top: 20px;
    }
}

/* Custom animations */
.elementor-form {
    animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
*/
