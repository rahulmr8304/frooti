const rotatingImage = document.getElementById("rotatingImage");

  // Add scroll event listener to rotate the image on scroll
  window.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY;
    // Rotate the image based on scroll position
    rotatingImage.style.transform = "translate(-50%, -50%) rotate(" + scrollPosition / 3 + "deg)";
  });



 // JavaScript to handle alert close functionality
document.addEventListener("DOMContentLoaded", function () {
    const closeButton = document.querySelector(".close-alert");
    const alertBox = document.getElementById("footer-alert");

    closeButton.addEventListener("click", function () {
        alertBox.classList.add("hidden");
    });
}); 