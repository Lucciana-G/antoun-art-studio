"use strict";

const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("header nav");

menuButton.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
});