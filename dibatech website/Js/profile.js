// 5. PROFILE PAGE LOGIC (Only runs when looking at profile.html)
const displayProfileName = document.getElementById('displayProfileName');
const metaFullName = document.getElementById('metaFullName');
const metaEmail = document.getElementById('metaEmail');
const editProfileBtn = document.getElementById('editProfileBtn');

if (displayProfileName || metaFullName) {
    const savedName = localStorage.getItem('diba_user_name') || "Student User";
    const savedEmail = localStorage.getItem('diba_user_email') || "student@dibatech.com";

    if (displayProfileName) displayProfileName.innerText = savedName;
    if (metaFullName) metaFullName.innerText = savedName;
    if (metaEmail) metaEmail.innerText = savedEmail;
}


// Frontend-only edit notification placeholder
// Frontend-only edit notification placeholder (Premium Modal Version)
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const comingSoonModal = document.getElementById('comingSoonModal');
            if (comingSoonModal) {
                comingSoonModal.style.display = 'flex';
            }
        });
    }


    