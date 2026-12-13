const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
let images = [];
let index = 0;

function show(i) {
    index = (i + images.length) % images.length;
    lbImg.src = images[index];
}

document.querySelectorAll('.car-img').forEach(img => {
    img.addEventListener('click', () => {
        images = img.dataset.images.split(',').map(n => n.trim());
        show(0);
        lb.style.display = 'flex';
    });
});

document.getElementById('lb-next').onclick = () => show(index + 1);
document.getElementById('lb-prev').onclick = () => show(index - 1);
document.getElementById('lb-close').onclick = () => lb.style.display = 'none';