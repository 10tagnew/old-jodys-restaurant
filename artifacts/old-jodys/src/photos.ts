/* The restaurant's own photos; see CREDITS.md. */
import storefrontSrc from '@/assets/photos/neon-storefront.webp';
import chickenFriedSteakSrc from '@/assets/photos/chicken-fried-steak-cutout.webp';
import bloomerSrc from '@/assets/photos/onion-bloomer-cutout.webp';
import jodyBurgerSrc from '@/assets/photos/jody-burger-cutout.webp';
import catfishSrc from '@/assets/photos/catfish-cutout.webp';
import burgersRingsSrc from '@/assets/photos/burgers-rings-cutout.webp';
import nowSrc from '@/assets/photos/jodys-2020.webp';
import thenSrc from '@/assets/photos/jodys-big-burger-1960s.webp';
import griddleSrc from '@/assets/photos/griddle.webp';

export type Photo = { src: string; width: number; height: number; alt: string };

export const storefront: Photo = { src: storefrontSrc, width: 720, height: 479, alt: 'The Old Jody’s at night: a glowing blue cowboy hat sign and neon cowboys above the front door' };
export const chickenFriedSteak: Photo = { src: chickenFriedSteakSrc, width: 532, height: 476, alt: 'Chicken fried steak covered in cream gravy with mashed potatoes' };
export const bloomer: Photo = { src: bloomerSrc, width: 480, height: 430, alt: 'Fried onion bloomer around a cup of dipping sauce' };
export const jodyBurger: Photo = { src: jodyBurgerSrc, width: 900, height: 728, alt: 'Jody Burger with cheese and thick-cut bacon' };
export const catfish: Photo = { src: catfishSrc, width: 693, height: 365, alt: 'Fried catfish fillets with onion rings' };
export const burgersRings: Photo = { src: burgersRingsSrc, width: 660, height: 758, alt: 'A burger beside a tangle of onion rings' };
export const now: Photo = { src: nowSrc, width: 618, height: 449, alt: 'Classic cars parked out front of The Old Jody’s in 2020' };
export const then: Photo = { src: thenSrc, width: 618, height: 449, alt: 'Jody’s Big Burger stand in a 1960s black and white photo' };
export const griddle: Photo = { src: griddleSrc, width: 960, height: 720, alt: 'Burger patties and buns on the flat-top griddle' };
