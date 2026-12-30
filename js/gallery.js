"use strict";
const slides = document.querySelectorAll(".slide");
const button = document.querySelector("#pause");

let current = 0;
let paused = false;

function show(){
    slides.forEach((slide, i) => slide.hidden = i !==current);
}

setInterval(()=>{
    if(!paused){
        current = (current + 1) % slides.length;
        show();
    }
}, 4000);

button.addEventListener("click", () =>{
    paused = !paused;
    button.textContent =paused ? "Play" : "Pause";
});

show();