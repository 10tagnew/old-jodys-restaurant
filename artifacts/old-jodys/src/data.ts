export const phoneHref = 'tel:+12547789954';
export const address = '1219 South 1st St #A, Temple, TX 76504';

export type MenuItem = { name: string; detail?: string; price?: string };
export type MenuCategory = { label: string; note?: string; items: MenuItem[] };

export const menuCategories: MenuCategory[] = [
  {
    label: 'Specialties',
    items: [
      { name: 'Legendary Hand-Breaded Chicken Fried Steak' },
      { name: 'Chicken Fried Chicken' },
      { name: '10 oz & 16 oz Rib Eye' },
      { name: 'Tenderloin Tips', detail: 'Fried or grilled' },
      { name: 'Steak & Shrimp' },
      { name: 'Hamburger Steak' },
      { name: 'Pork Cutlet' },
      { name: 'Beef Liver & Onions' },
      { name: 'Meatloaf', detail: 'Mon–Wed' },
    ],
  },
  {
    label: 'Burgers & Sandwiches',
    items: [
      { name: '1/3 lb Jody Burger', detail: 'All natural, with all the fixins; single, double, or triple meat' },
      { name: 'Club Sandwich' },
      { name: 'Steak Sandwich' },
      { name: 'Pork Sandwich' },
      { name: 'Fish Sandwich' },
      { name: 'BLT' },
      { name: 'Homemade Chili' },
      { name: 'Frito Pie' },
      { name: 'Seasonal Stew & Cornbread' },
      { name: 'Seasonal Chicken & Dumplings' },
    ],
  },
  {
    label: 'Appetizers',
    items: [
      { name: 'Double-Battered Onion Bloomer', price: '$6.99' },
      { name: 'Homemade Onion Rings' },
      { name: 'Fried Gator' },
      { name: 'Bacon Wrapped Shrimp' },
      { name: 'Frog Legs' },
      { name: 'Fried Okra' },
      { name: 'Fried Tomatoes' },
      { name: 'Fried Mushrooms' },
      { name: 'Fried Pickles' },
      { name: "Joey's Jalapenos" },
      { name: 'Chili Cheese Fries' },
    ],
  },
  {
    label: 'Seafood',
    note: 'Served with salad, choice of fries, baked potato, or mashed potatoes, and rolls.',
    items: [
      { name: 'Catfish', detail: 'Whole or fillets' },
      { name: 'Shrimp' },
      { name: 'Coconut Shrimp' },
      { name: 'Shrimp & Catfish' },
      { name: 'Grilled Fish' },
      { name: 'Fresh Oysters', detail: 'Seasonal' },
    ],
  },
  {
    label: 'Desserts & Drinks',
    items: [
      { name: 'Peach Cobbler' },
      { name: 'Banana Pudding' },
      { name: 'Fried Ice Cream' },
      { name: 'Fried Oreos' },
      { name: 'Fried Twinkies' },
      { name: 'Sweet Tea', detail: 'Free refills' },
      { name: "Joey's Cold Draft Beer on tap", detail: '22 oz, 32 oz, 34 oz XL — Bud, Bud Light, ZiegenBock & Red Beer' },
    ],
  },
];

export const timeline = [
  { year: '1958', text: "Jody and Mary Franks opened Jody's Big Burger in Temple. Jody cooked; Mary was the carhop." },
  { year: '1963', text: "They bought Snappy's Drive Inn, which became Jody's Snappy Drive Inn, known today as The Old Jody's Restaurant." },
  { year: '1984', text: 'Their son Joey Franks took over.' },
  { year: 'Today', text: 'Joey and his wife Sheryl Franks carry on the family tradition, with another generation of grandchildren growing up in the restaurant.' },
];

export const mapsHref =
  'https://www.google.com/maps/dir/?api=1&destination=1219+South+1st+St+%23A%2C+Temple%2C+TX+76504';
