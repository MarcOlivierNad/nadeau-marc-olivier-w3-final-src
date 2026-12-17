import barba from "@barba/core"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { gsapAnimations } from "./gsap.js"




const MUSIQUE = document.getElementById("musique");
 let LOGO_AUDIO = document.getElementById("conteneur").addEventListener("click", () => {
    if (MUSIQUE.paused) {
    MUSIQUE.play();
    } else {
    MUSIQUE.pause();
        }
    
      
        
 })

barba.init({

  transitions: [{

    leave(data) {
      return gsap.to(data.current.container, { opacity: 0, duration: 0.4 })
    },

    enter(data) {
      data.current.container.remove() // Retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
      window.scrollTo(0, 0) // Retourne en haut de la page
      return gsap.from(data.next.container, { opacity: 0, duration: 0.4 })
    },

    after() {
      
      ScrollTrigger.killAll()
      // Recréer ici les animations de la nouvelle page. Exemple : 
      gsapAnimations() 
    }

  }]
})


gsapAnimations()
