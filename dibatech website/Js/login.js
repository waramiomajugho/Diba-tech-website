


// --- PART 1: REMEMBER ME (RUNS AUTOMATICALLY WHEN PAGE LOADS) ---
document.addEventListener('DOMContentLoaded', () => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    const savedPassword = localStorage.getItem('rememberedPassword'); // Added: Read saved password
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword'); // Added: Target password input

    // If data was saved previously, autofill BOTH inputs and check the box
    if (emailInput && passwordInput && rememberMeCheckbox) {
        if (savedEmail) emailInput.value = savedEmail;
        if (savedPassword) passwordInput.value = savedPassword; // Added: Fill password field
        
        if (savedEmail || savedPassword) {
            rememberMeCheckbox.checked = true;
        }
    }
});

// --- PART 2: FORM SUBMISSION INTERACTION ---
document.getElementById('loginForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    
    if (emailInput && passwordInput && rememberMeCheckbox) {
        const emailValue = emailInput.value;
        const passwordValue = passwordInput.value;
        
        // If checked, save BOTH email and password to browser memory
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedEmail', emailValue);
            localStorage.setItem('rememberedPassword', passwordValue); // Added: Save password
        } else {
            // If unchecked, completely clear both from memory
            localStorage.removeItem('rememberedEmail');
            localStorage.removeItem('rememberedPassword'); // Added: Clear password
        }
    }
    
    // Direct gateway entry straight into your dashboard panel
    window.location.href = 'dashboard.html';
});

// --- PART 3: FORGOT PASSWORD INTERACTION CONTROLLER ---
document.getElementById('forgotPasswordBtn')?.addEventListener('click', function(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('loginEmail')?.value;
    const toast = document.getElementById('toastNotification');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastIcon || !toastMessage) return;

    if (!emailInput) {
        toastIcon.textContent = "⚠️";
        toastMessage.textContent = "Please enter your Email Address first so we know where to send the link!";
        toast.style.borderColor = "#ef4444"; 
    } else {
        toastIcon.textContent = "🔒";
        toastMessage.textContent = `Reset link sent successfully to: ${emailInput}`;
        toast.style.borderColor = "#2563eb"; 
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
});