/**
 * Guides that are genuinely useful next to a service, gadget, product-area or
 * location page. Keys are page paths; a prefix match is used for detail pages.
 */
const guideMap: Record<string, string[]> = {
  '/mobile-repair/screen-replacement': [
    'phone-screen-damage-repair-guide',
    'what-to-consider-buying-screen-protector',
    'repair-vs-replace-smartphone-guide'
  ],
  '/mobile-repair/battery-replacement': [
    'phone-battery-drains-quickly-causes-fixes',
    'phone-overheating-causes-solutions',
    'smartphone-battery-capacity-mah-explained'
  ],
  '/mobile-repair/charging-port-repair': [
    'phone-stops-charging-reasons-fixes',
    'signs-phone-charging-port-damaged',
    'how-to-select-right-charging-adapter'
  ],
  '/mobile-repair/water-damage': [
    'what-to-check-before-giving-phone-for-repair',
    'protect-data-before-phone-repair',
    'mobile-repair-cost-factors-nepal'
  ],
  '/mobile-repair/software-repair': [
    'protect-data-before-phone-repair',
    'what-to-check-before-giving-phone-for-repair',
    'repair-vs-replace-smartphone-guide'
  ],
  '/mobile-repair/iphone-repair': [
    'iphone-warranty-check-nepal',
    'check-phone-warranty-mdms-authenticity-nepal',
    'phone-screen-damage-repair-guide'
  ],
  '/mobile-repair/android-repair': [
    'check-phone-warranty-mdms-authenticity-nepal',
    'mobile-repair-cost-factors-nepal',
    'choose-smartphone-everyday-use-nepal'
  ],
  '/gadget-repair/xbox-repair': [
    'xbox-wont-turn-on-fix-nepal',
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair/playstation-repair': [
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'xbox-wont-turn-on-fix-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair/speaker-repair': [
    'bluetooth-speaker-not-charging-repair-nepal',
    'how-to-choose-bluetooth-speaker-nepal',
    'how-to-choose-earbuds-everyday-use'
  ],
  '/gadget-repair/power-bank-repair': [
    'how-to-choose-power-bank-nepal',
    'important-safety-considerations-using-power-bank',
    'power-bank-capacity-mah-real-world-use'
  ],
  '/gadget-repair/toy-repair': [
    'electronic-toy-rc-car-repair-nepal',
    'electronic-device-repair-itahari-visit-guide',
    'important-safety-considerations-using-power-bank'
  ],
  '/gadget-repair/almost-anything-electronic-repair': [
    'tv-sound-but-no-picture-repair-nepal',
    'laptop-not-charging-or-turning-on-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair': [
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'xbox-wont-turn-on-fix-nepal',
    'bluetooth-speaker-not-charging-repair-nepal'
  ],
  '/electronics-repair': [
    'tv-sound-but-no-picture-repair-nepal',
    'laptop-not-charging-or-turning-on-nepal',
    'bluetooth-speaker-not-charging-repair-nepal'
  ],
  '/computer-robotics-services': [
    'laptop-not-charging-or-turning-on-nepal',
    'protect-data-before-phone-repair',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/winter-heating-repair': [
    'geyser-not-heating-water-nepal',
    'room-heater-not-working-nepal',
    'winter-electronics-repair-checklist-itahari'
  ],
  '/winter-heating-repair/geyser-repair': [
    'geyser-not-heating-water-nepal',
    'electric-water-heater-safety-nepal',
    'winter-electronics-repair-checklist-itahari'
  ],
  '/winter-heating-repair/room-heater-repair': [
    'room-heater-not-working-nepal',
    'winter-electronics-repair-checklist-itahari',
    'electric-water-heater-safety-nepal'
  ],
  '/winter-heating-repair/other-heating-appliance-repair': [
    'winter-electronics-repair-checklist-itahari',
    'electric-water-heater-safety-nepal',
    'room-heater-not-working-nepal'
  ],
  '/products': [
    'choose-smartphone-everyday-use-nepal',
    'how-to-choose-power-bank-nepal',
    'smart-home-guide-beginners-nepal'
  ],
  '/service-areas': [
    'electronic-device-repair-itahari-visit-guide',
    'mobile-repair-cost-factors-nepal',
    'check-phone-warranty-mdms-authenticity-nepal'
  ]
};

const locationGuides = [
  'electronic-device-repair-itahari-visit-guide',
  'mobile-repair-cost-factors-nepal',
  'check-phone-warranty-mdms-authenticity-nepal'
];

export function guidesForPath(path: string): string[] {
  if (guideMap[path]) return guideMap[path];
  if (path.startsWith('/service-areas/')) return locationGuides;
  return [];
}
