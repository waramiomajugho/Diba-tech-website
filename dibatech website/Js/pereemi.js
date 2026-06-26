
// 🤝 PEREEMI COMMUNITY HUB TIMELINE CONTEXT (`js/Sections/pereemi.js`)

document.addEventListener("DOMContentLoaded", function() {
    const feedInput = document.getElementById('feedInput');
    const postMsgBtn = document.getElementById('postMsgBtn');
    const socialStream = document.getElementById('socialStream');

    if (postMsgBtn && feedInput && socialStream) {
        postMsgBtn.addEventListener('click', function() {
            const text = feedInput.value.trim();
            
            if (text === "") {
                alert("Please input text metrics before broadcasting inside the community timeline.");
                return;
            }

            const newPost = document.createElement('div');
            newPost.className = 'feed-post';
            
            newPost.innerHTML = `
                <div class="post-header">
                    <strong>Student Contributor (You)</strong>
                    <span class="post-time">Just now</span>
                </div>
                <p class="post-body">${escapeHTML(text)}</p>
            `;

            socialStream.insertBefore(newPost, socialStream.firstChild);
            feedInput.value = "";
        });
    }

    function escapeHTML(str) {
        return str.replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/"/g, "&quot;")
                  .replace(/'/g, "&#039;");
    }
});