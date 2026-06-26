



//  LEARNING MATERIALS PAGE CONTROLLER - COMPLETE RESET

document.addEventListener("DOMContentLoaded", function() {
    
    // ---- 1. Live Search and Category Filter Engine ----
    const searchInput = document.getElementById('materialsSearch');
    const filterButtons = document.querySelectorAll('.mat-filter-btn');
    const cards = document.querySelectorAll('.material-card');

    function filterMaterials() {
        const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
        const activeFilterBtn = document.querySelector('.mat-filter-btn.active');
        const activeCategory = activeFilterBtn ? activeFilterBtn.getAttribute('data-cat') : "all";

        cards.forEach(card => {
            const cardTitle = card.getAttribute('data-title').toLowerCase();
            const cardCategory = card.getAttribute('data-category');

            const matchesSearch = cardTitle.includes(searchText);
            const matchesCategory = (activeCategory === "all" || cardCategory === activeCategory);

            if (matchesSearch && matchesCategory) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterMaterials);
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterMaterials();
        });
    });

    // ---- 2. Coming Soon Modal Window Core System ----
    const comingSoonModal = document.getElementById('comingSoonModal');
    const closeX = document.getElementById('closeComingSoon');
    const closeBtn = document.getElementById('closeComingSoonBtn');
    
    // Catching BOTH possible classes to guarantee the click never gets missed
    const downloadButtons = document.querySelectorAll('.simulate-dl-btn, .coming-soon-target');

    function openModal(e) {
        if (e) e.preventDefault();
        if (comingSoonModal) {
            comingSoonModal.style.display = 'flex';
        }
    }

    function closeModal() {
        if (comingSoonModal) {
            comingSoonModal.style.display = 'none';
        }
    }

    // Attach click events securely to every action layout button
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    if (closeX) closeX.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Dismiss overlay on background touch click
    window.addEventListener('click', function(e) {
        if (e.target === comingSoonModal) {
            closeModal();
        }
    });
});