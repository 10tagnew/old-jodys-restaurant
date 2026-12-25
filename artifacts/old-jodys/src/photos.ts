/* The restaurant's own photos from theoldjodys.com, except the cobbler (see CREDITS.md). */
import heroSrc from '@/assets/photos/jody-burger-bacon.webp';
import neonSignSrc from '@/assets/photos/neon-sign.webp';
import chickenFriedSteakSrc from '@/assets/photos/chicken-fried-steak.webp';
import burgersSrc from '@/assets/photos/burgers-onion-rings.webp';
import bloomerSrc from '@/assets/photos/onion-bloomer.webp';
import cobblerSrc from '@/assets/photos/skillet-cobbler-stock.webp';
import thenPhotoSrc from '@/assets/photos/jodys-big-burger-1960s.webp';
import nowPhotoSrc from '@/assets/photos/jodys-2020.webp';
import storefrontSrc from '@/assets/photos/neon-storefront.webp';
import griddleSrc from '@/assets/photos/griddle.webp';
import teamSrc from '@/assets/photos/team.webp';
import jukeboxSrc from '@/assets/photos/jukebox.webp';
import catfishSrc from '@/assets/photos/catfish-onion-rings.webp';
import tapsSrc from '@/assets/photos/beer-taps.webp';
import stewSrc from '@/assets/photos/stew-cornbread.webp';

export type Photo = { src: string; width: number; height: number; alt: string; focus?: string };

export const hero: Photo = { src: heroSrc, width: 960, height: 720, alt: "A double-meat Jody Burger with cheese and bacon" };
export const neonSign: Photo = { src: neonSignSrc, width: 720, height: 479, alt: "Blue neon cowboy hat above the Jody’s name" };
export const chickenFriedSteak: Photo = { src: chickenFriedSteakSrc, width: 592, height: 440, alt: "Chicken fried steak under cream gravy with mashed potatoes" };
export const burgers: Photo = { src: burgersSrc, width: 960, height: 958, alt: "Two burgers beside a paper sack of onion rings" };
export const bloomer: Photo = { src: bloomerSrc, width: 550, height: 412, alt: "Fried onion bloomer around a cup of dipping sauce" };
export const cobbler: Photo = { src: cobblerSrc, width: 900, height: 1200, alt: "A golden-crusted cobbler in a cast iron skillet (stock photo)" };
export const thenPhoto: Photo = { src: thenPhotoSrc, width: 618, height: 449, alt: "Black and white photo of the Jody’s Big Burger stand in the 1960s" };
export const nowPhoto: Photo = { src: nowPhotoSrc, width: 618, height: 449, alt: "Classic cars parked outside The Old Jody’s in 2020" };
export const storefront: Photo = { src: storefrontSrc, width: 720, height: 479, alt: "The Old Jody’s storefront lit with neon at night" };
export const griddle: Photo = { src: griddleSrc, width: 960, height: 720, alt: "Burger patties and buns on the flat-top griddle" };
export const team: Photo = { src: teamSrc, width: 1440, height: 955, alt: "The team in navy Jody’s shirts outside the restaurant" };
export const jukebox: Photo = { src: jukeboxSrc, width: 720, height: 960, alt: "The lit-up jukebox" };
export const catfish: Photo = { src: catfishSrc, width: 661, height: 380, alt: "Fried catfish fillets and onion rings" };
export const taps: Photo = { src: tapsSrc, width: 685, height: 1100, alt: "Draft beer taps under a Cold Beer Here sign" };
export const stew: Photo = { src: stewSrc, width: 639, height: 812, alt: "Bowl of stew beside cornbread" };

export type Plate = { id: string; name: string; note: string; price?: string; photo: Photo };

export const plates: Plate[] = [
  { id: 'chicken-fried-steak', name: 'Chicken Fried Steak', note: 'Legendary and hand-breaded.', photo: chickenFriedSteak },
  { id: 'jody-burger', name: 'Jody Burger', note: '1/3 lb all natural, with all the fixins. Single, double or triple meat.', photo: burgers },
  { id: 'onion-bloomer', name: 'Double-Battered Onion Bloomer', note: 'Start the table off.', price: '$6.99', photo: bloomer },
  { id: 'peach-cobbler', name: 'Peach Cobbler', note: 'Save room. Stock photo, not from our kitchen.', photo: cobbler },
];

export const gallery: Photo[] = [storefront, griddle, team, catfish, jukebox, stew, taps];
