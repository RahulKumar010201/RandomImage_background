const baseURL = 'https://source.unsplash.com/random/300x300';
const content = document.querySelector('.content');
const button = document.querySelector('#load');

// function to load random images
function loadImages(count = 6) {
  content.innerHTML = ''; // clear old images
  for (let i = 0; i < count; i++) {
    const img = document.createElement('img');
    img.src = `${baseURL}?sig=${Math.random()}`; // ensures random image each time
    img.alt = 'Random Image';
    img.style.borderRadius = '10px';
    img.style.boxShadow = '0 4px 8px rgba(255,255,255,0.2)';
    content.appendChild(img);
  }
}

// load images when button is clicked
button.addEventListener('click', () => loadImages());
