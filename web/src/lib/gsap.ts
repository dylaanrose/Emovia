// GSAP et ScrollTrigger, enregistrés une seule fois. Toutes les animations du site importent d'ici.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Sur téléphone, la barre d'adresse qui se replie ne doit pas recalculer les positions en plein défilement.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
