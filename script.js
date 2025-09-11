let sliders = document.querySelectorAll('.slider');
let dotContainers = document.querySelector('.dots-container');
let nextBtn = document.querySelector('.nav.next');
let prevBtn = document.querySelector('.nav.prev');

let currentIndex = 0;
let autoPlayInterval

function showSlide(index) {
    //menghapus class active di komponen slider dan dots-container
    sliders.forEach((slide, i) => {
        slide.classList.remove('active');
        if (dotContainers.children[i]) {
            dotContainers.children[i].classList.remove('active');
        }
    })
    //tampilkan slider
    sliders[index].classList.add('active');
    if (dotContainers.children[index]) {
        dotContainers.children[index].classList.add('active')
    }
}

function nextSlider() {
    currentIndex = (currentIndex + 1) % sliders.length;
    showSlide(currentIndex);
}

function prevSlider() {
    currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
    showSlide(currentIndex);
}

nextBtn.addEventListener('click', () => {
    nextSlider()
    resetAutoPlay
})
prevBtn.addEventListener('click', () => {
    prevSlider()
    resetAutoPlay()
})
function starAutoPlay() {
    autoPlayInterval = setInterval(nextSlider, 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    starAutoPlay();
}

function createDots() {
    sliders.forEach((_, i) => {
        let dot = document.createElement('span')
        dot.classList.add('dot');
        dot.addEventListener('click', () => {
            currentIndex = i;
            showSlide(currentIndex);
            resetAutoPlay();
        })
        dotContainers.appendChild(dot);
    })
    showSlide(currentIndex);
}
createDots();
starAutoPlay();