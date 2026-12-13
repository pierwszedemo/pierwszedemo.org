import michal from "./assets/fundatorzy/michal.jpg";
import ola from "./assets/fundatorzy/ola.jpg";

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
