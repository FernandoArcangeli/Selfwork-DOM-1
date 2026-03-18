let btn1 = document.querySelector('.btn1');
let btn2 = document.querySelector('.btn2');
let btn3 = document.querySelector('.btn3');
let paragrafi = document.querySelectorAll('.paragrafi');

btn1.addEventListener('click', () => {
    paragrafi.forEach((p) => {
        p.style.color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    });
});

btn2.addEventListener('click', () => {
    paragrafi.forEach((p) => {
        p.classList.toggle('bold');
    });
});

btn3.addEventListener('click', () => {
    paragrafi.forEach((p) => {
        p.classList.toggle('none');
    });
});
