const CAT_API_URL = 'https://api.thecatapi.com/v1/images/search?limit=10';
const galleryGridElement = document.getElementById('cats-gallery');
const loadCatsButton = document.getElementById('load-cats-btn');
const loaderElement = document.getElementById('loader');

function showLoader() {
    loaderElement.classList.add('is-visible');
}

function hideLoader() {
    loaderElement.classList.remove('is-visible');
}

function createImageElement(imageUrl) {
    const galleryItem = document.createElement('div');
    galleryItem.classList.add('gallery-item');

    const imgElement = document.createElement('img');
    imgElement.classList.add('gallery-item__image');
    imgElement.src = imageUrl;

    galleryItem.appendChild(imgElement);
    return galleryItem;
}

async function loadAndDisplayCats() {
    showLoader();

    try {
        const response = await fetch(CAT_API_URL);

        if (!response.ok) {
            throw new Error('HTTP error! status: ${response.status}');
        }

        const catsData = await response.json();

        galleryGridElement.innerHTML = '';

        catsData.forEach(cat => {
            const catImageElement = createImageElement(cat.url);
            galleryGridElement.appendChild(catImageElement);
        });

    } catch (error) {
        console.error('Error fetching cats:', error);
        galleryGridElement.innerHTML = '<p class="error-message">Failed to load cats. Please try again later.</p>';
    } finally {
        hideLoader();
    }
}

loadCatsButton.addEventListener('click', (event) => {
    event.preventDefault();
    loadAndDisplayCats();
});
