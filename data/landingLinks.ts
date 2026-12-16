import type { BlogPost } from './blogs';

export interface LandingLink {
  href: string;
  title: string;
  text: string;
}

export interface LandingLinkSet {
  heading: string;
  primary: LandingLink;
  more: LandingLink[];
}

const repairLandingPages: Record<string, LandingLink> = {
  '/mobile-repair': { href: '/mobile-repair', title: 'Phone repair in Itahari', text: 'Screens, batteries, charging ports, water damage and software faults, with the price agreed first.' },
  '/mobile-repair/screen-replacement': { href: '/mobile-repair/screen-replacement', title: 'Phone screen replacement', text: 'Cracked glass, dead touch or lines on the display, usually done the same day for common models.' },
  '/mobile-repair/battery-replacement': { href: '/mobile-repair/battery-replacement', title: 'Phone battery replacement', text: 'Fast draining, swelling or random shutdowns, tested before it goes back to you.' },
  '/mobile-repair/water-damage': { href: '/mobile-repair/water-damage', title: 'Water damage phone repair', text: 'Board cleaning and testing for phones that got wet. The sooner it arrives, the better the odds.' },
  '/gadget-repair': { href: '/gadget-repair', title: 'Gadget and console repair', text: 'Xbox, PlayStation, speakers, power banks, toys and almost any small electronic device.' },
  '/gadget-repair/xbox-repair': { href: '/gadget-repair/xbox-repair', title: 'Xbox repair', text: 'Power, HDMI and controller faults on Xbox consoles.' },
  '/gadget-repair/speaker-repair': { href: '/gadget-repair/speaker-repair', title: 'Speaker and audio repair', text: 'Bluetooth speakers, earbuds and sound systems with power, charging or sound faults.' },
  '/gadget-repair/almost-anything-electronic-repair': { href: '/gadget-repair/almost-anything-electronic-repair', title: 'Almost any electronic repair', text: 'Send a photo and the fault, and we tell you honestly if it is worth repairing.' },
  '/service-areas': { href: '/service-areas', title: 'Areas we serve', text: 'Itahari, Biratnagar, Dharan, Inaruwa, Duhabi, Urlabari, Damak and Birtamod.' },
  '/electronics-repair': { href: '/electronics-repair', title: 'Electronics repair near Itahari', text: 'Phones, TVs, laptops, speakers and home electronics assessed at one workshop.' },
  '/computer-robotics-services': { href: '/computer-robotics-services', title: 'Laptop, PC and robotics help', text: 'Laptop repair and cleaning, PC setup and school project support.' },
  '/laptop-computer-accessories': { href: '/laptop-computer-accessories', title: 'Laptop and computer accessories', text: 'Chargers, batteries, SSD and RAM, keyboards, bags, printers, ink and routers.' },
  '/winter-heating-repair': { href: '/winter-heating-repair', title: 'Geyser and heater repair', text: 'Water heaters and room heaters checked before and during winter.' },
  '/mobile-phones': { href: '/mobile-phones', title: 'Smartphones in Itahari', text: 'New phones with VAT bill and MDMS registration, confirmed before you order.' },
  '/gadgets-accessories': { href: '/gadgets-accessories', title: 'Gadgets and accessories', text: 'Earbuds, chargers, cables, cases and everyday accessories from the shop.' },
  '/smart-home': { href: '/smart-home', title: 'Smart home devices', text: 'Plugs, bulbs, switches and cameras with setup advice for Nepal homes.' },
  '/power-banks': { href: '/power-banks', title: 'Power banks in Itahari', text: 'Power banks with real capacity, safe charging and warranty.' }
};

const projectLandingPages: Record<string, LandingLink> = {
  '/robotics-projects': { href: '/robotics-projects', title: 'Robotics and project services', text: 'Arduino, ESP, CNC making, 3D printing, robotics, automation and smart home projects.' },
  '/robotics-parts': { href: '/robotics-parts', title: 'Motor drivers and electronic components', text: 'Motor drivers, stepper motor drivers, boards, sensors, motors, displays and wiring for student and maker projects.' },
  '/robotics-projects/arduino-projects': { href: '/robotics-projects/arduino-projects', title: 'Arduino project help', text: 'Wiring, code, sensors and displays for Arduino builds.' },
  '/robotics-projects/esp32-esp8266-projects': { href: '/robotics-projects/esp32-esp8266-projects', title: 'ESP32 and ESP8266 projects', text: 'Wi-Fi switches, sensors and monitoring with ESP boards.' },
  '/robotics-projects/cnc-making': { href: '/robotics-projects/cnc-making', title: 'CNC making', text: 'Panels, enclosures and prototypes cut from your design.' },
  '/robotics-projects/3d-printing': { href: '/robotics-projects/3d-printing', title: '3D printing', text: 'Prototypes, enclosures and parts printed from your model.' },
  '/robotics-projects/robotics': { href: '/robotics-projects/robotics', title: 'Robotics project help', text: 'Line followers, obstacle avoiders and other robot builds.' },
  '/robotics-projects/automation-projects': { href: '/robotics-projects/automation-projects', title: 'Automation projects', text: 'Sensors, timers and relay control for homes and small businesses.' },
  '/robotics-projects/smart-home-projects': { href: '/robotics-projects/smart-home-projects', title: 'Smart home projects', text: 'Himal Smart Home products and home automation.' }
};

const repairClusters = new Set(['mobile-repair', 'gadget-repair', 'winter-heating']);

export function landingLinksFor(post: BlogPost): LandingLinkSet {
  const primary = projectLandingPages[post.parentClusterUrl] ?? repairLandingPages[post.parentClusterUrl] ?? repairLandingPages['/electronics-repair'];
  if (post.cluster === 'projects') {
    return {
      heading: 'Get help with this project',
      primary,
      more: [
        projectLandingPages['/robotics-projects'],
        projectLandingPages['/robotics-parts'],
        { href: '/contact', title: 'Ask on WhatsApp', text: 'Send your project details to confirm scope and estimate first.' }
      ].filter(link => link.href !== primary.href)
    };
  }
  const isRepair = repairClusters.has(post.cluster);

  const more: LandingLink[] = isRepair
    ? [
        { href: '/repair-price', title: 'Repair price guide', text: 'See typical price ranges before you message us.' },
        { href: '/service-areas', title: 'Areas we serve', text: 'Itahari, Biratnagar, Dharan, Inaruwa, Damak, Birtamod and more.' },
        { href: '/contact', title: 'Ask on WhatsApp', text: 'Send the model and the fault to get an estimate first.' }
      ]
    : [
        { href: '/products', title: 'All products', text: 'Browse phones, accessories, smart home devices and power banks.' },
        { href: '/mobile-repair', title: 'Phone repair', text: 'If something goes wrong later, the repair workshop is next door.' },
        { href: '/contact', title: 'Ask about availability', text: 'Confirm price, stock, VAT bill and warranty first.' }
      ];

  return {
    heading: isRepair ? 'Get this repaired in Itahari and eastern Nepal' : 'Shop this topic at Himal Electronics',
    primary,
    more: more.filter(link => link.href !== primary.href)
  };
}
