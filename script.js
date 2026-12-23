const option = document.querySelector('.option');
const menu = document.querySelector('.components ul');
const overlay = document.querySelector('.overlay');


option.addEventListener('click', () =>{
    option.classList.toggle('on');
    menu.classList.toggle('on');    
    overlay.classList.toggle('on');
});

const containerCard = document.querySelector('.container-cards');
const cards = document.querySelectorAll('.card-bolo');


let currentSlider = 0;

function hiddenSlider(){
    cards.forEach(item => item.classList.remove('on'));
}

function showSlider(){
    cards[currentSlider].classList.add('on');
}

function nextSlider(){
    hiddenSlider()
    if(currentSlider == cards.length -1){
        currentSlider = 0
    }else{
        currentSlider++
    }
    showSlider()
}

setInterval(() => {
    nextSlider();
}, 3000);


const VerMais = document.querySelector('.ver-mais');
const btnVerMais = document.querySelector('.btn-ver-mais');
const btnContent = document.querySelector('.btn-ver-mais > p');

btnVerMais.addEventListener('click', () => {
    VerMais.classList.toggle('on');

    if (VerMais.classList.contains('on')) {
        btnContent.textContent = 'VER MENOS';
    } else {
        btnContent.textContent = 'VER MAIS';
    }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) =>{
         if (entry.isIntersecting) { //Se ele estiver sendo observado...
            entry.target.classList.add('show'); //Adiciona .show ao elemento.
        }
    });
});

document.querySelectorAll('.obj').forEach((element) => {
    observer.observe(element);
});