
// ASSIGNMENTS MODULE FILTER & POPUP CONTROLLER (`js/Sections/assignments.js`)

document.addEventListener("DOMContentLoaded", function() {
    const searchInput = document.getElementById('assignmentSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const assignmentCards = document.querySelectorAll('.assignment-card');
    const modal = document.getElementById('assignmentModal');
    const closeModal = document.getElementById('closeModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    // Simulated database payload structure 
    const assignmentDatabase = {
        "1": {
            title: "JavaScript Loops and Logic",
            course: "Frontend Web Development",
            status: "Pending (Due June 24, 2026)",
            instructions: "Create a program containing separate solutions analyzing iteration functions. Use 'for' and 'while' loops to compute dataset array sequences. Submit your work as a packed .zip archive containing index.js."
        },
        "2": {
            title: "UI Wireframe Design Project",
            course: "UI/UX Design Foundations",
            status: "Pending (Due June 28, 2026)",
            instructions: "Design low-fidelity layout desktop wireframes for a service portal agency. Focus on user onboarding layouts, workspace grids, and navigation patterns using Figma. Share your access link."
        },
        "3": {
            title: "Semantic HTML Layout Structuring",
            course: "Frontend Web Development",
            status: "Completed (Graded)",
            instructions: "Construct an 11-page layout hierarchy containing header structure blocks, section segment groupings, and descriptive form controls. Perfect structural alignment scores 100%."
        }
    };

    // Card Live Refinement Logic
    function filterTasks() {
        const query = searchInput ? searchInput.value.toLowerCase() : "";
        let activeFilter = "all";
        
        filterBtns.forEach(btn => { 
            if(btn.classList.contains('active')) activeFilter = btn.getAttribute('data-filter'); 
        });

        assignmentCards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            const status = card.getAttribute('data-status');
            
            const matchesSearch = title.includes(query);
            const matchesFilter = (activeFilter === "all" || status === activeFilter);

            card.style.display = (matchesSearch && matchesFilter) ? "flex" : "none";
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterTasks);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterTasks();
        });
    });

    // Content Population Modal Engine
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const data = assignmentDatabase[id];
            
            if (data && modal) {
                document.getElementById('modalTitle').innerText = data.title;
                document.getElementById('modalCourse').innerText = data.course;
                document.getElementById('modalStatus').innerText = data.status;
                document.getElementById('modalInstructions').innerText = data.instructions;
                modal.style.display = "flex";
            }
        });
    });

    function hideModalWindow() { 
        if (modal) modal.style.display = "none"; 
    }
    
    if (closeModal) closeModal.addEventListener('click', hideModalWindow);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideModalWindow);
});