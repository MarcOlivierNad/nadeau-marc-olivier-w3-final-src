import './style.css'
import { gsapAnimations } from "./gsap.js"
gsapAnimations()

const MUSIQUE = document.getElementById("musique");
 let LOGO_AUDIO = document.getElementById("conteneur").addEventListener("click", () => {
    if (MUSIQUE.paused) {
    MUSIQUE.play();
    } else {
    MUSIQUE.pause();
        }
    
      
        
 })
 


