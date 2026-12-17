import './style.css'
import { gsapAnimations } from "./gsap.js"
import "./barba.js";
gsapAnimations()

const BOUTON_AUDIO = document.getElementById("sfx")
const BOUTON_SFX = document.getElementById("jouer_jeu").addEventListener("click", () => {
 
    BOUTON_AUDIO.play();
      
        
 })




