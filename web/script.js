/*==========================================
        SELECTORS
==========================================*/

const cards = document.querySelectorAll(".card");

const nextBtns = document.querySelectorAll(".next");

const prevBtns = document.querySelectorAll(".prev");

const yesBtn = document.getElementById("yes");

const noBtn = document.getElementById("no");

const success = document.getElementById("success");

const music = document.getElementById("music");


/*==========================================
        CURRENT CARD
==========================================*/

let currentCard = 0;


/*==========================================
        SHOW CARD
==========================================*/

function showCard(index){

    cards.forEach(card=>{

        card.classList.remove("active");

    });

    cards[index].classList.add("active");

}


/*==========================================
        NEXT BUTTON
==========================================*/

nextBtns.forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentCard < cards.length-1){

            currentCard++;

            showCard(currentCard);

            startMusic();

        }

    });

});


/*==========================================
        PREVIOUS BUTTON
==========================================*/

prevBtns.forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentCard>0){

            currentCard--;

            showCard(currentCard);

        }

    });

});


/*==========================================
        START MUSIC
==========================================*/

function startMusic(){

    if(music.paused){

        music.volume = .4;

        music.play().catch(()=>{});

    }

}


/*==========================================
        YES BUTTON
==========================================*/

yesBtn.addEventListener("click",()=>{

    success.style.display="flex";

    startMusic();

});


/*==========================================
        NO BUTTON
==========================================*/

function moveButton(){

    const padding = 40;

    const maxX = window.innerWidth - noBtn.offsetWidth - padding;

    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const x = Math.random() * maxX;

    const y = Math.random() * maxY;

    noBtn.style.position="fixed";

    noBtn.style.left = x + "px";

    noBtn.style.top = y + "px";

}


noBtn.addEventListener("mouseenter",moveButton);

noBtn.addEventListener("mouseover",moveButton);

noBtn.addEventListener("touchstart",(e)=>{

    e.preventDefault();

    moveButton();

});


/*==========================================
        ESCAPE CLICK
==========================================*/

document.addEventListener("mousemove",(e)=>{

    if(currentCard!==3) return;

    const rect = noBtn.getBoundingClientRect();

    const distance = Math.hypot(

        e.clientX-(rect.left+rect.width/2),

        e.clientY-(rect.top+rect.height/2)

    );

    if(distance<120){

        moveButton();

    }

});


/*==========================================
        KEYBOARD
==========================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(currentCard<cards.length-1){

            currentCard++;

            showCard(currentCard);

        }

    }

    if(e.key==="ArrowLeft"){

        if(currentCard>0){

            currentCard--;

            showCard(currentCard);

        }

    }

});


/*==========================================
        INIT
==========================================*/

showCard(currentCard);