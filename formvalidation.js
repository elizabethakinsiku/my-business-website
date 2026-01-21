/**
 * Contact Form Validation
 * Validates form inputs and displays error messages
 */

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    // Form submission handler
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Real-time validation on blur
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(function(input) {
      input.addEventListener('blur', function() {
        validateField(this);
      });
      
      // Clear error on input
      input.addEventListener('input', function() {
        clearFieldError(this);
      });
    });
  }
});

/**
 * Handle form submission
 * @param {Event} e - Submit event
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  // Get form elements
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  const successMsg = document.getElementById('successMsg');
  
  // Reset previous errors and success messages
  clearAllErrors();
  successMsg.classList.remove('show');
  successMsg.textContent = '';
  
  // Validation state
  let isValid = true;
  let firstErrorField = null;
  
  // Validate name
  if (!validateField(name)) {
    isValid = false;
    if (!firstErrorField) firstErrorField = name;
  }
  
  // Validate email
  if (!validateField(email)) {
    isValid = false;
    if (!firstErrorField) firstErrorField = email;
  }
  
  // Validate subject
  if (!validateField(subject)) {
    isValid = false;
    if (!firstErrorField) firstErrorField = subject;
  }
  
  // Validate message
  if (!validateField(message)) {
    isValid = false;
    if (!firstErrorField) firstErrorField = message;
  }
  
  // If form is valid, submit to Formspree
  if (isValid) {
    console.log('Form validation passed, attempting to submit to Formspree');
    submitToFormspree(contactForm);
  } else {
    // Focus on first error field
    if (firstErrorField) {
      firstErrorField.focus();
    }
  }
}

/**
 * Submit form data to Formspree
 * @param {HTMLFormElement} form - The contact form
 */
function submitToFormspree(form) {
  const formData = new FormData(form);
  const actionUrl = form.action;

  console.log('Submitting to:', actionUrl);

  fetch(actionUrl, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    console.log('Formspree response status:', response.status);
    if (response.ok) {
      return response.json();
    } else {
      throw new Error('Formspree submission failed');
    }
  })
  .then(data => {
    console.log('Formspree response data:', data);
    showSuccessMessage();
    form.reset();
  })
  .catch(error => {
    console.error('Error submitting to Formspree:', error);
    showErrorMessage('Sorry, there was an error sending your message. Please try again later.');
  });
}

/**
 * Show error message for submission failure
 * @param {string} message - Error message
 */
function showErrorMessage(message) {
  const successMsg = document.getElementById('successMsg');
  if (successMsg) {
    successMsg.innerHTML = '&#10060; ' + message;
    successMsg.classList.add('show');
    successMsg.classList.add('error');
    setTimeout(function() {
      successMsg.classList.remove('show');
      successMsg.classList.remove('error');
    }, 5000);
  }
}

/**
 * Validate a single field
 * @param {HTMLElement} field - Input or textarea element
 * @returns {boolean} - Whether the field is valid
 */
function validateField(field) {
  const fieldId = field.id;
  const errorElement = document.getElementById('error-' + fieldId);
  const value = field.value.trim();
  let errorMessage = '';
  
  // Check if field is empty
  if (!value) {
    errorMessage = getFieldRequiredMessage(fieldId);
    field.classList.add('error');
    showFieldError(field, errorMessage);
    return false;
  }
  
  // Field-specific validation
  switch (fieldId) {
    case 'name':
      if (value.length < 2) {
        errorMessage = 'Please enter at least 2 characters for your name.';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        errorMessage = 'Please enter a valid name (letters, spaces, hyphens, and apostrophes only).';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      break;
      
    case 'email':
      if (!isValidEmail(value)) {
        errorMessage = 'Please enter a valid email address.';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      break;
      
    case 'subject':
      if (value.length < 3) {
        errorMessage = 'Please enter at least 3 characters for the subject.';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      break;
      
    case 'message':
      if (value.length < 10) {
        errorMessage = 'Message must be at least 10 characters long.';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      if (value.length < 30) {
        errorMessage = 'Please provide more details (at least 30 characters).';
        field.classList.add('error');
        showFieldError(field, errorMessage);
        return false;
      }
      break;
  }
  
  // Clear error if validation passed
  clearFieldError(field);
  return true;
}

/**
 * Check if email is valid format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Get required field message
 * @param {string} fieldId - Field ID
 * @returns {string} - Error message
 */
function getFieldRequiredMessage(fieldId) {
  const messages = {
    'name': 'Full name is required.',
    'email': 'Email address is required.',
    'subject': 'Subject is required.',
    'message': 'Message is required.'
  };
  
  return messages[fieldId] || 'This field is required.';
}

/**
 * Show error message for a field
 * @param {HTMLElement} field - Field element
 * @param {string} message - Error message
 */
function showFieldError(field, message) {
  const fieldId = field.id;
  const errorElement = document.getElementById('error-' + fieldId);
  
  if (errorElement) {
    errorElement.textContent = message;
  }
}

/**
 * Clear error for a specific field
 * @param {HTMLElement} field - Field element
 */
function clearFieldError(field) {
  const fieldId = field.id;
  const errorElement = document.getElementById('error-' + fieldId);
  
  field.classList.remove('error');
  
  if (errorElement) {
    errorElement.textContent = '';
  }
}

/**
 * Clear all error messages
 */
function clearAllErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  const inputElements = document.querySelectorAll('input, textarea');
  
  errorElements.forEach(function(element) {
    element.textContent = '';
  });
  
  inputElements.forEach(function(element) {
    element.classList.remove('error');
  });
}

/**
 * Show success message
 */
function showSuccessMessage() {
  const successMsg = document.getElementById('successMsg');

  if (successMsg) {
    successMsg.innerHTML = '&#10004; Thank you! Your message has been sent successfully. I\'ll get back to you soon!';
    successMsg.classList.add('show');
    successMsg.classList.remove('error'); // Ensure no error styling

    // Scroll to success message
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Hide success message after 5 seconds
    setTimeout(function() {
      successMsg.classList.remove('show');
    }, 5000);
  }
}

/**
 * Form input highlight effects
 */
document.querySelectorAll('.form-group input, .form-group textarea').forEach(function(field) {
  field.addEventListener('focus', function() {
    this.closest('.form-group').classList.add('focused');
  });
  
  field.addEventListener('blur', function() {
    this.closest('.form-group').classList.remove('focused');
  });
});
