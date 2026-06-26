
// CONTROLLER ENGINE 


// --- 1. THEME ENGINE FAIL-SAFE INSTANT SYNC ---
(function() {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-theme');
    }
})();

document.addEventListener("DOMContentLoaded", function() {




    
    // --- 2. GLOBAL SYSTEM ELEMENT SELECTORS ---
    const welcomeName = document.getElementById('welcomeName');
    const profileName = document.getElementById('profileName');
    const logoutBtn = document.getElementById('logoutBtn');
    const themeToggle = document.getElementById('themeToggle');
    const sidebarCloseBtn = document.getElementById('sidebarToggle');
    const sidebarOpenBtn = document.getElementById('sidebarOpenToggle');
    const dashboardContainer = document.querySelector('.dashboard-container');
    const comingSoonModal = document.getElementById('comingSoonModal');
    const closeX = document.getElementById('closeComingSoon');
    const closeBtn = document.getElementById('closeComingSoonBtn');





    // --- 3. DYNAMIC PROFILE NAME POPULATION ---
    if (welcomeName || profileName) {
        const savedName = localStorage.getItem('diba_user_name');
        if (savedName) {
            if (welcomeName) welcomeName.innerText = savedName;
            if (profileName) profileName.innerText = savedName;
        } else {
            if (welcomeName) welcomeName.innerText = "Student";
            if (profileName) profileName.innerText = "DibaTech Student";
        }
    }




    // --- 4. SESSION TERMINATION MANAGER ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('diba_is_logged_in');
            window.location.href = 'login.html';
        });
    }



    // --- 5. INTERACTIVE DARK THEME CONTROLLER ---
    if (themeToggle && localStorage.getItem('darkMode') === 'enabled') {
        themeToggle.checked = true;
    }

    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('dark-theme');
                localStorage.setItem('darkMode', 'enabled');
            } else {
                document.body.classList.remove('dark-theme');
                localStorage.setItem('darkMode', 'disabled');
            }
        });
    }




    
    // --- 6. COLLAPSIBLE SIDEBAR MENU CONTROLS ---
    function toggleSidebar(e) {
        e.preventDefault();
        if (dashboardContainer) {
            dashboardContainer.classList.toggle('sidebar-collapsed');
        }
    }

    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', toggleSidebar);
    if (sidebarOpenBtn) sidebarOpenBtn.addEventListener('click', toggleSidebar);

    // --- 7. GLOBAL COMING SOON MODAL CLOSURE HANDLERS ---
    function hideComingSoon() {
        if (comingSoonModal) comingSoonModal.style.display = 'none';
    }

    if (closeX) closeX.addEventListener('click', hideComingSoon);
    if (closeBtn) closeBtn.addEventListener('click', hideComingSoon);

    window.addEventListener('click', function(e) {
        if (e.target === comingSoonModal) {
            hideComingSoon();
        }
    });
});