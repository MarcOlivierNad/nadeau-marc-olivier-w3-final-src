import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function gsapAnimations() {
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
      pinSpacing: true,
      markers: true,
    },
  });
  gsap.timeline({
    scrollTrigger: {
      trigger: ".titre_commandes",
      start: "bottom bottom",
      end: "+=700",
      scrub: 1,
      markers: true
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
  

  // gsap.from(".boite", {
  //   x: 200,
  //   rotation: 90,
  //   duration: 1.5
  // })
}
