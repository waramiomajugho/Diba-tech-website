//  SIGN UP LOGIC (Only runs when looking at signup.html)
document.getElementById('signupForm').addEventListener('submit', function(event) {
    // 1. Stop the page from refreshing immediately
    event.preventDefault();
    
    // 2. Grab the passwords from the inputs
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // 3. Make sure the passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match. Please check them and try again!");
        return; // Stops the code here so the modal doesn't open
    }
    
    // 4. If everything looks good, open your Congratulations Modal!
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.classList.add('is-active');
    }
});