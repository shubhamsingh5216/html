// Get image elements
var img1 = document.querySelector("#one");
var img2 = document.querySelector("#two");

// Add click event listener to the button
document.querySelector("#swapButton").addEventListener("click", function() {
    // Swap the 'src' of the two images
    var tempSrc = img1.src;
    img1.src = img2.src;
    img2.src = tempSrc;
});
