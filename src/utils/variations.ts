export interface VariationSetItem {
  productName: string;
  quantity: number;
}

export interface VariationSet {
  name: string;
  items: VariationSetItem[];
}

export const PRODUCT_VARIATIONS: VariationSet[] = [
  {
    name: 'Pistol Set A',
    items: [
      { productName: 'Pistol MK II', quantity: 1 },
      { productName: 'Pistol Ammo', quantity: 10 },
      { productName: 'Armor', quantity: 2 },
    ],
  },
  {
    name: 'Pistol Set B',
    items: [
      { productName: 'Pistol MK II', quantity: 1 },
      { productName: 'Pistol MK II', quantity: 1 },
      { productName: 'Pistol MK II', quantity: 1 },
      { productName: 'Pistol Ammo', quantity: 30 },
      { productName: 'Heavy Armor', quantity: 5 },
    ],
  },
  {
    name: 'SMG Set A',
    items: [
      { productName: 'Mini SMG', quantity: 1 },
      { productName: 'SMG Ammo', quantity: 10 },
      { productName: 'Armor', quantity: 2 },
    ],
  },
  {
    name: 'SMG Set B',
    items: [
      { productName: 'Mini SMG', quantity: 1 },
      { productName: 'SMG Ammo', quantity: 20 },
      { productName: 'Heavy Armor', quantity: 5 },
    ],
  },
  {
    name: 'Rifle Set A',
    items: [
      { productName: 'Assault Rifle MK II', quantity: 1 },
      { productName: 'Rifle Ammo', quantity: 10 },
      { productName: 'Armor', quantity: 2 },
    ],
  },
  {
    name: 'Rifle Set B',
    items: [
      { productName: 'Assault Rifle MK II', quantity: 1 },
      { productName: 'Assault Rifle MK II', quantity: 1 },
      { productName: 'Rifle Ammo', quantity: 20 },
      { productName: 'Heavy Armor', quantity: 5 },
    ],
  },
  {
    name: 'Armor Set A',
    items: [
      { productName: 'Armor', quantity: 1 },
      { productName: 'Heavy Armor', quantity: 3 },
    ],
  },
  {
    name: 'Armor Set B',
    items: [
      { productName: 'Armor', quantity: 2 },
      { productName: 'Heavy Armor', quantity: 5 },
    ],
  },
  {
    name: 'Ammo Set A',
    items: [
      { productName: 'Pistol Ammo', quantity: 10 },
      { productName: 'SMG Ammo', quantity: 10 },
      { productName: 'Rifle Ammo', quantity: 10 },
    ],
  },
  {
    name: 'Ammo Set B',
    items: [
      { productName: 'Pistol Ammo', quantity: 30 },
      { productName: 'SMG Ammo', quantity: 30 },
      { productName: 'Rifle Ammo', quantity: 30 },
    ],
  },
];

export const WEAPON_TYPES = [
  'Pistol MK II',
  'Mini SMG',
  'Assault Rifle MK II',
  'Silver Katana',
  'Knife',
  'Bat Lvl 1',
];
