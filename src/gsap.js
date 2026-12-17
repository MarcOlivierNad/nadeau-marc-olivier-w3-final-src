import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, SplitText);
export function gsapAnimations() {

  const TITRE_COMMANDES = document.querySelector(".titre_commandes")
  const TOUCHES_WASD = document.querySelector(".touches_WASD")
  const TOUCHES_EY = document.querySelector(".touches_EY")
  const BTN_CONTACT = document.querySelector(".btn_contact")
  const CONTENEUR_ZONES = document.querySelector(".conteneur-zones")

  if (TITRE_COMMANDES, TOUCHES_WASD, TOUCHES_EY, BTN_CONTACT, CONTENEUR_ZONES) {

  gsap.set(".titre_commandes", {
    autoAlpha: 0,
  });
  gsap.set(".touches_WASD", {
    autoAlpha: 0,
  });
  gsap.set(".touches_EY", {
    autoAlpha: 0,
  });
  gsap.set(".btn_contact", {
    autoAlpha: 0,
  });
  // Code GSAP ici. Exemple :
  gsap.to(".conteneur-zones", {
    xPercent: -66.66,
    duration: 5,
    scrollTrigger: {
      trigger: ".conteneur-zones",
      start: "top top",
      scrub: true,
      pin: true,
      pinSpacing: true
    },
  });
  gsap.timeline({
    scrollTrigger: {
      trigger: ".titre_commandes",
      start: "bottom bottom",
      end: "+=700",
      scrub: 1
    },
  })

  .to(".titre_commandes", {
    autoAlpha: 1
  })
  .to(".touches_WASD", {
    autoAlpha: 1,
  })
  .to(".touches_EY", {
    autoAlpha: 1,
  })
  .to(".btn_contact", {
    autoAlpha: 1,
  });
  
  }

  const TITRE_CONTENU = document.querySelector("#TITRE")

  if (TITRE_CONTENU) {
  const TITRE_ACCUEIL = SplitText.create("#TITRE", { type: "chars" })


console.log(TITRE_ACCUEIL)

  gsap.from(TITRE_ACCUEIL.chars, {
    opacity: 0,
    rotation: 180,
    duration: 0.5,
    ease: "power4.out",
    stagger: 0.05
  });
  }

 const interrupteur = document.querySelector(".theme-controller")
 const icone_interrupteur = document.getElementById("interchange")

// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
 let nuit = 0;


gsap.set("#nuit", {fill: "#ff8709"})
gsap.set("#jour", {autoAlpha: 0})

 
document.querySelector(".theme-controller").addEventListener("click", () => {
  if (nuit == 0) {
    gsap.to("#nuit", { morphSVG: "#jour", fill: "#000000", duration: 0.4 });
    nuit = 1;
    if (localStorage.getItem('theme') === 'dark') {
  interrupteur.checked = true

}

// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'dark')
  } else {
    localStorage.setItem('theme', 'light')

  }
})
  } else {
    gsap.to("#nuit", {
      morphSVG: "#nuit",
      fill: "#ff8709",
      duration: 0.4,
    });
    nuit = 0;
    
  }


});











}
