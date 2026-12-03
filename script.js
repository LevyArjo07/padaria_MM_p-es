const option = document.querySelector('.option');
const menu = document.querySelector('.components ul');

option.addEventListener('click', () =>{
    option.classList.toggle('on');
    menu.classList.toggle('on');    
})
