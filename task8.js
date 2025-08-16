var data = [
    { name: "Harsh Sharma", src: "images/veg.jpg" },
    { name: "Neha Sharma", src: "images/veg.jpg" },
    { name: "Isha Sharma", src: "images/veg.jpg" },
    { name: "Suruti Sharma", src: "images/veg.jpg" }
];

var pers = "";
var peopleContainer = document.querySelector(".people");
var input = document.querySelector("input"); // Select the input field from the DOM

// Function to render the filtered people
function renderPeople(filteredData) {
    var pers = "";
    filteredData.forEach(function (elem) {
        pers += '<div class="person">' +
                '<div class="img">' +
                '<img src="' + elem.src + '">' +
                '</div>' +
                '<h4>' + elem.name + '</h4>' +
                '</div>';
    });
    peopleContainer.innerHTML = pers;
}

// Initial render
renderPeople(data);

// Add event listener for input change
input.addEventListener("input", function() {
    var matching = data.filter(function(e) {
        return e.name.toLowerCase().startsWith(input.value.toLowerCase());
    });
    renderPeople(matching); // Update the display with filtered results
});
