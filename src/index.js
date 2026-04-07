import "./styles.css";

import loadHome from "./home.js"

import loadMenu from "./menu.js"

import loadAbout from "./about.js"

const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const aboutBtn = document.getElementById("about-btn");


homeBtn.addEventListener("click",  () => {
    const content = document.getElementById("content");
    content.innerHTML = "";
    loadHome();
})
menuBtn.addEventListener("click", () => {
    const content = document.getElementById("content");
    content.innerHTML = "";
    loadMenu();
})


aboutBtn.addEventListener("click", () => {
    const content = document.getElementById("content");
    content.innerHTML = "";
    loadAbout();
});


loadHome();