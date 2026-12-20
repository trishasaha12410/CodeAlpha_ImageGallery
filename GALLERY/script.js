const images = document.querySelectorAll('.photo-card img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;

// ছবিতে ক্লিক করলে লাইটবক্স ওপেন হবে
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentIndex = index;
    showImage(currentIndex);
    lightbox.style.display = 'flex';
  });
});

// নির্দিষ্ট ইনডেক্সের ছবি দেখানোর ফাংশন
function showImage(index) {
  lightboxImg.src = images[index].src;
  lightboxImg.alt = images[index].alt;
}

// পরের ছবি (Next)
nextBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // ব্যাকগ্রাউন্ড ক্লিক ইভেন্ট আটকাবে
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

// আগের ছবি (Previous)
prevBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

// Close বাটনে ক্লিক করলে বন্ধ হবে
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// ছবির বাইরে কালো জায়গায় ক্লিক করলে বন্ধ হবে
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// কিবোর্ড কন্ট্রোল (Esc, Left Arrow, Right Arrow)
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'Escape') {
      lightbox.style.display = 'none';
    } else if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    } else if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    }
  }
});