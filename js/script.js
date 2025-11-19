document.addEventListener("DOMContentLoaded", function () {
    // Live time/date update
    function updateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const timeString = now.toLocaleDateString('en-US', options);
        const timeElement = document.getElementById('live-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
    updateTime();
    setInterval(updateTime, 1000);

    // Lightbox functionality
    window.openLightbox = function(img) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        lightbox.style.display = 'block';
        lightboxImg.src = img.src;
    };

    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        lightbox.style.display = 'none';
    };

    const form = document.getElementById("enquiryForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // Inputs
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Error containers
            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");

            // Clear old errors
            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";

            let hasError = false;

            // Validate Name
            if (name === "") {
                nameError.textContent = "Please enter your full name.";
                hasError = true;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === "") {
                emailError.textContent = "Please enter your email address.";
                hasError = true;
            } else if (!emailRegex.test(email)) {
                emailError.textContent = "Please enter a valid email address.";
                hasError = true;
            }

            // Validate Message
            if (message === "") {
                messageError.textContent = "Please enter your message.";
                hasError = true;
            }

            // If errors exist → stop
            if (hasError) return;

            // If no errors → show success
            messageError.style.color = "green";
            messageError.textContent = `Thank you, ${name}! Your enquiry has been submitted successfully.`;

            form.reset();
        });
    }
});
