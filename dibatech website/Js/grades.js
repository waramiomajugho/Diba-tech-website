//  GRADES & GPA CALCULATOR LOGIC (Only runs when looking at grades.html)
const gpaDropdowns = document.querySelectorAll('.gpa-select');
const gpaResultDisplay = document.getElementById('gpaResult');

function calculateProjectedGPA() {
    let totalPoints = 0;
    let totalCredits = 0;

    gpaDropdowns.forEach(select => {
        const gradeValue = parseFloat(select.value);
        const creditWeights = parseInt(select.getAttribute('data-credits'));

        totalPoints += (gradeValue * creditWeights);
        totalCredits += creditWeights;
    });

    if (totalCredits > 0) {
        const finalGPA = (totalPoints / totalCredits).toFixed(2);
        if (gpaResultDisplay) {
            gpaResultDisplay.innerText = finalGPA;
        }
    }
}

// Attach alteration change hooks to the form selectors
gpaDropdowns.forEach(select => {
    select.addEventListener('change', calculateProjectedGPA);
});