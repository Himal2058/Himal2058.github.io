/**
 * Guides that are genuinely useful next to a service, gadget, product-area or
 * location page. Keys are page paths; a prefix match is used for detail pages.
 */
const guideMap: Record<string, string[]> = {
  '/mobile-repair/screen-replacement': [
    'phone-touch-not-working-ghost-touch-fix-nepal',
    'cracked-phone-display-keep-using-or-repair-nepal',
    'original-vs-aftermarket-phone-screen-nepal',
    'phone-screen-damage-repair-guide',
    'how-long-does-phone-repair-take-nepal'
  ],
  '/mobile-repair/battery-replacement': [
    'swollen-phone-battery-warning-signs-nepal',
    'phone-battery-drains-quickly-causes-fixes',
    'phone-wont-turn-on-causes-fixes-nepal'
  ],
  '/mobile-repair/charging-port-repair': [
    'phone-stops-charging-reasons-fixes',
    'signs-phone-charging-port-damaged',
    'how-to-select-right-charging-adapter'
  ],
  '/mobile-repair/water-damage': [
    'phone-fell-in-water-what-to-do-nepal',
    'monsoon-electronics-care-eastern-nepal',
    'protect-data-before-phone-repair'
  ],
  '/mobile-repair/software-repair': [
    'phone-hanging-slow-lagging-causes-fixes-nepal',
    'protect-data-before-phone-repair',
    'what-to-check-before-giving-phone-for-repair',
    'repair-vs-replace-smartphone-guide'
  ],
  '/mobile-repair/iphone-repair': [
    'phone-camera-blurry-black-not-opening-fix-nepal',
    'iphone-warranty-check-nepal',
    'check-phone-warranty-mdms-authenticity-nepal',
    'phone-screen-damage-repair-guide',
    'sim-not-detected-no-network-signal-phone-fix-nepal'
  ],
  '/mobile-repair/android-repair': [
    'phone-camera-blurry-black-not-opening-fix-nepal',
    'check-phone-warranty-mdms-authenticity-nepal',
    'mobile-repair-cost-factors-nepal',
    'choose-smartphone-everyday-use-nepal'
  ],
  '/gadget-repair/xbox-repair': [
    'game-controller-stick-drift-repair-nepal',
    'xbox-wont-turn-on-fix-nepal',
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'ps4-ps5-overheating-loud-fan-shutting-off-fix-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair/playstation-repair': [
    'ps4-ps5-overheating-loud-fan-shutting-off-fix-nepal',
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'xbox-wont-turn-on-fix-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair/speaker-repair': [
    'earbuds-one-side-not-working-fix-nepal',
    'bluetooth-speaker-not-charging-repair-nepal',
    'how-to-choose-bluetooth-speaker-nepal',
    'how-to-choose-earbuds-everyday-use'
  ],
  '/gadget-repair/power-bank-repair': [
    'power-bank-price-nepal-10000-20000-50000mah-compared',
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
    'smartwatch-not-charging-battery-repair-nepal',
    'repair-or-replace-electronics-not-worth-it-nepal',
    'tv-sound-but-no-picture-repair-nepal',
    'laptop-not-charging-or-turning-on-nepal',
    'electronic-device-repair-itahari-visit-guide'
  ],
  '/gadget-repair': [
    'ps4-ps5-overheating-loud-fan-shutting-off-fix-nepal',
    'ps4-ps5-no-display-hdmi-repair-nepal',
    'xbox-wont-turn-on-fix-nepal',
    'bluetooth-speaker-not-charging-repair-nepal'
  ],
  '/electronics-repair': [
    'repair-or-replace-electronics-not-worth-it-nepal',
    'tv-sound-but-no-picture-repair-nepal',
    'tv-no-picture-backlight-fault-nepal',
    'monsoon-electronics-care-eastern-nepal'
  ],
  '/robotics-projects': [
    'electronic-project-ideas-nepal-students',
    'line-following-robot-parts-and-logic-nepal',
    'arduino-i2c-lcd-wiring-guide-nepal',
    'esp8266-vs-esp32-which-board-nepal',
    'relay-home-automation-safety-basics-nepal',
    '3d-printing-basics-for-student-projects-nepal',
    'cnc-making-basics-for-projects-nepal'
  ],
  '/robotics-parts': [
    'how-to-choose-motor-driver-nepal',
    'stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal',
    'arduino-sda-scl-pins-uno-nano-mega-esp32',
    'electronic-project-ideas-nepal-students',
    'motor-driver-basics-arduino-nepal',
    'line-following-robot-parts-and-logic-nepal',
    'arduino-i2c-lcd-wiring-guide-nepal',
    'arduino-robotics-school-project-help-nepal'
  ],
  '/laptop-computer-accessories': [
    'how-to-choose-laptop-charger-adapter-nepal',
    'ssd-vs-hdd-ram-upgrade-guide-nepal',
    'how-to-choose-laptop-bag-cooling-pad-keyboard-mouse-nepal',
    'printer-ink-and-wifi-router-buying-basics-nepal'
  ],
  '/computer-robotics-services': [
    'arduino-robotics-school-project-help-nepal',
    'line-following-robot-parts-and-logic-nepal',
    'arduino-robotics-school-project-help-nepal',
    'laptop-not-charging-or-turning-on-nepal',
    'laptop-slow-or-overheating-causes-fixes-nepal',
    'protect-data-before-phone-repair'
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
  '/winter-heating-repair/blower-fan-heater-repair': [
    'room-heater-not-working-nepal',
    'winter-electronics-repair-checklist-itahari'
  ],
  '/winter-heating-repair/inverter-ups-battery-repair': [
    'winter-electronics-repair-checklist-itahari',
    'monsoon-electronics-care-eastern-nepal'
  ],
  '/mobile-phones': [
    'what-is-mah-phone-battery-higher-mah-better',
    '4g-vs-5g-phone-do-you-need-5g-nepal',
    'choose-smartphone-everyday-use-nepal',
    'check-phone-warranty-mdms-authenticity-nepal'
  ],
  '/mobile-phones/android': [
    '4g-vs-5g-phone-do-you-need-5g-nepal',
    'check-phone-warranty-mdms-authenticity-nepal'
  ],
  '/mobile-phones/iphone': [
    '4g-vs-5g-phone-do-you-need-5g-nepal',
    'iphone-warranty-check-nepal'
  ],
  '/gadgets-accessories': [
    'wireless-charging-explained-is-it-worth-it-nepal',
    'bluetooth-speaker-vs-soundbar-which-to-buy-nepal',
    'how-to-choose-earbuds-everyday-use'
  ],
  '/gadgets-accessories/chargers-cables': [
    'power-bank-price-nepal-10000-20000-50000mah-compared',
    'wireless-charging-explained-is-it-worth-it-nepal',
    'usbc-cable-types-fast-charging-compatibility'
  ],
  '/gadgets-accessories/bluetooth-speakers': [
    'bluetooth-speaker-vs-soundbar-which-to-buy-nepal',
    'how-to-choose-bluetooth-speaker-nepal'
  ],
  '/power-banks': [
    'power-bank-price-nepal-10000-20000-50000mah-compared',
    'wireless-charging-explained-is-it-worth-it-nepal',
    'how-to-choose-power-bank-nepal'
  ],
  '/products': [
    'power-bank-price-nepal-10000-20000-50000mah-compared',
    'choose-smartphone-everyday-use-nepal',
    'how-to-choose-power-bank-nepal',
    'smart-home-guide-beginners-nepal'
  ],
  '/service-areas': [
    'sim-not-detected-no-network-signal-phone-fix-nepal',
    'send-phone-for-repair-courier-biratnagar-dharan-damak',
    'choose-phone-repair-shop-itahari-biratnagar-dharan',
    'electronic-device-repair-itahari-visit-guide'
  ]
};

const locationGuides = [
  'phone-hanging-slow-lagging-causes-fixes-nepal',
  'send-phone-for-repair-courier-biratnagar-dharan-damak',
  'choose-phone-repair-shop-itahari-biratnagar-dharan',
  'mobile-repair-cost-factors-nepal'
];

export function guidesForPath(path: string): string[] {
  if (guideMap[path]) return guideMap[path];
  if (path.startsWith('/service-areas/')) return locationGuides;
  return [];
}
