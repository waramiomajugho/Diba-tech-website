// 7. LEARNING MATERIALS PAGE LOGIC (Only runs when looking at learning-materials.html)
const matSearchInput = document.getElementById('materialsSearch');
const matFilterBtns = document.querySelectorAll('.mat-filter-btn');
const materialCards = document.querySelectorAll('.material-card');

function filterMaterials() {
    const query = matSearchInput ? matSearchInput.value.toLowerCase() : "";
    let activeCat = "all";
    
    matFilterBtns.forEach(btn => { if(btn.classList.contains('active')) activeCat = btn.getAttribute('data-cat'); });

    materialCards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        const category = card.getAttribute('data-category');
        
        const matchesSearch = title.includes(query);
        const matchesCat = (activeCat === "all" || category === activeCat);

        if (matchesSearch && matchesCat) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

if (matSearchInput) {
    matSearchInput.addEventListener('input', filterMaterials);
}

matFilterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        matFilterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterMaterials();
    });
});

// Simulated File Downloading Hook Alert
document.querySelectorAll('.simulate-dl-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const file = this.getAttribute('data-filename');
        alert(`Downloading asset stream context data package: "${file}" locally to device space. (Simulated)`);
    });

    });


    // ==========================================================
// 📚 LEARNING MATERIALS LIVE CONTROLLER & MODAL DRIVER
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
    // ---- A. Live Search and Tab Category Filter Engines ----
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
                card.style.display = "flex"; // Match found
            } else {
                card.style.display = "none";  // Hide out of view
            }
        });
    }

    // Attach search keypress event listeners
    if (searchInput) {
        searchInput.addEventListener('input', filterMaterials);
    }

    // Attach filter click transitions
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterMaterials();
        });
    });

    // ---- B. Premium Modal Display Engine Open/Close ----
    const comingSoonModal = document.getElementById('comingSoonModal');
    const closeX = document.getElementById('closeComingSoon');
    const closeBtn = document.getElementById('closeComingSoonBtn');
    const modalTriggers = document.querySelectorAll('.coming-soon-target');

    function openModal(e) {
        if (e) e.preventDefault();
        if (comingSoonModal) comingSoonModal.style.display = 'flex';
    }

    function closeModal() {
        if (comingSoonModal) comingSoonModal.style.display = 'none';
    }

    // Bind triggers safely across all current page cards
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', openModal);
    });

    if (closeX) closeX.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Safely dismiss modal window on background click
    window.addEventListener('click', function(e) {
        if (e.target === comingSoonModal) {
            closeModal();
        }
    });
});
        