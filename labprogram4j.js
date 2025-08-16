
// Select the button and add an event listener
const button = document.getElementById('myButton');
button.addEventListener('click', () => {
  console.log('Button clicked!');
});

// Select the image and add a mouseover event listener
const image = document.getElementById('myImage');
image.addEventListener('mouseover', () => {
  image.style.borderColor = 'red';
});

image.addEventListener('mouseout', () => {
  image.style.borderColor = 'black';
});

// Add an event listener to the document to log the key pressed
document.addEventListener('keydown', (e) => {
  console.log(`Key pressed: ${e.key}`);
});

