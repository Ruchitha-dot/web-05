
// Activity 5: JavaScript Basics and User Interaction

// Toast Notification Function
function showToast(message) {

    let toast = document.getElementById("toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";

        toast.style.position = "fixed";
        toast.style.bottom = "30px";
        toast.style.right = "30px";
        toast.style.backgroundColor = "#101f3c";
        toast.style.color = "white";
        toast.style.padding = "15px 25px";
        toast.style.borderRadius = "8px";
        toast.style.fontSize = "16px";
        toast.style.zIndex = "2000";
        toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.3s ease";

        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = "1";

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {

        toast.style.opacity = "0";

    }, 3000);
}


// Smooth Scrolling and Book Button Event
document.querySelectorAll(".book-now").forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const bookingSection = document.getElementById("booking");

        if (bookingSection) {

            bookingSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            showToast(
                "Great! Scroll to the booking section to continue."
            );

        }

    });

});


// Console Message
console.log("IPL Ticket Booking Website Loaded Successfully!");
