let modal = document.getElementById("modal");
let openBtn = document.getElementById("openModal");
let closeBtn = document.getElementById("closeModal");
let overlay = document.getElementById("overlay");

function showModal(){
     
    modal.classList.add("show");
    overlay.style.display = 'block'
}
function hideModal(){
    modal.classList.remove("show");
    overlay.style.display = 'none';
}
openBtn.addEventListener('click' , showModal);
closeBtn.addEventListener('click' , hideModal);
overlay.addEventListener('click' , hideModal);
