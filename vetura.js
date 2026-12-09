
document.querySelectorAll('.car-img').forEach(img => {
const folder = img.dataset.folder;
const images = img.dataset.images.split(',').map(name => folder + name.trim());
let index = 0;

const box = img.parentElement;
const show = i => {
index = (i + images.length) % images.length;
img.src = images[index];
};

box.querySelector('.next').addEventListener('click', () => show(index + 1));
box.querySelector('.prev').addEventListener('click', () => show(index - 1));
});