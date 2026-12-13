import michal from "./assets/fundatorzy/michal.jpg";
import ola from "./assets/fundatorzy/ola.jpg";
import razem from "./assets/fundatorzy/razem.jpg";

/**
 * Zdjęcia fundatorów, klucz = `FOUNDERS[n].id`. Jedno miejsce dla slotów na
 * /fundacja i `image` w węzłach Person – alt i kadr opisują to samo zdjęcie,
 * więc nie mogą się rozjechać między stronami.
 * `position` to `object-position`: gdzie w kadrze jest twarz przy ciasnym slocie.
 */
export const FOUNDER_PHOTOS = {
	michal: {
		src: michal,
		alt: "Michał Miszczyszyn w okularach i różowej bluzie, z rękami skrzyżowanymi na piersi",
		position: "object-[center_20%]",
	},
	ola: {
		src: ola,
		alt: "Ola Geppert w białej bluzie z granatowym krawatem, uśmiechnięta",
		position: "object-[center_20%]",
	},
} as const;

/**
 * Wspólne zdjęcie fundatorów: polaroid w hero strony głównej i nagłówek
 * /fundacja. Nie trafia do JSON-LD – węzeł NGO ma logo, a każda osoba swój
 * portret.
 */
export const TEAM_PHOTO = {
	src: razem,
	alt: "Michał Miszczyszyn i Ola Geppert stoją obok siebie z rękami skrzyżowanymi na piersi",
	position: "object-[center_30%]",
} as const;
