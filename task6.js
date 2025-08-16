var home = document.querySelector("#home");
var about = document.querySelector("#about");
var contact = document.querySelector("#contact");

var hometext = document.querySelector("#hometext");
var abouttext = document.querySelector("#abouttext");
var contacttext = document.querySelector("#contacttext");

// Initially display only the home text
hometext.style.display = "block";
abouttext.style.display = "none";
contacttext.style.display = "none";

// Event listener for the "HOME" tab
home.addEventListener("click", function() {
    saaretexthatao();
    hometext.style.display = "block";
    hometext.style.width = "50%";
});

// Event listener for the "ABOUT" tab
about.addEventListener("click", function() {
    saaretexthatao();
    abouttext.style.display = "block";
    abouttext.style.width = "50%";
});

// Event listener for the "CONTACT" tab
contact.addEventListener("click", function() {
    saaretexthatao();
    contacttext.style.display = "block";
    contacttext.style.width = "50%";
});

// Correctly defined saaretexthatao function to hide all texts
function saaretexthatao() {
    hometext.style.display = "none";
    abouttext.style.display = "none";
    contacttext.style.display = "none";
}
