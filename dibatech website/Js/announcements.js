
//  ANNOUNCEMENTS PAGE EXPANDER LOGIC
document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.getAttribute('data-target');
        const contentBox = document.getElementById(`content-${id}`);

        if (contentBox) {
            // Check if element is currently collapsed
            if (!contentBox.style.maxHeight || contentBox.style.maxHeight === "0px") {
                // Expand content dynamically using scrollHeight dimensions
                contentBox.style.maxHeight = contentBox.scrollHeight + "px";
                this.innerText = "Read Less ↑";
            } else {
                // Collapse content box instantly back down to baseline
                contentBox.style.maxHeight = "0px";
                this.innerText = "Read More ↓";
            }
        }
    });
});

