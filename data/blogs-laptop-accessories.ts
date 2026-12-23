import type { BlogPost } from './blogs';

/**
 * Buying guides for /laptop-computer-accessories. No prices or stock levels are
 * stated: readers are told to ask. Photos are Unsplash stock images.
 */
const common = {
  cluster: 'gadgets-accessories',
  intent: 'Commercial',
  isPillar: false,
  publishedDate: '2026-12-16',
  parentClusterUrl: '/laptop-computer-accessories',
  relatedClusterSlugs: []
};

const ask = 'Himal Electronics in Sundarharaincha near Itahari handles these on request. Send your model on WhatsApp and we confirm availability and price before you travel. See all [laptop and computer accessories](/laptop-computer-accessories).';

export const laptopAccessoryPosts: BlogPost[] = [
  {
    ...common,
    id: 'laptop-acc-1',
    title: 'How to Choose a Replacement Laptop Charger',
    h1: 'How to choose a replacement laptop charger or adapter',
    slug: 'how-to-choose-laptop-charger-adapter-nepal',
    primaryQuery: 'laptop charger price in nepal',
    secondaryQueries: ['laptop adapter', 'type c laptop charger', 'laptop charger itahari', 'voltage of laptop charger', 'laptop charger voltage', 'what voltage is a laptop charger'],
    targetAudience: 'Laptop owners in Nepal whose charger is lost or broken.',
    problemSolved: 'Shows which figures on the old adapter must match before buying a new one.',
    outline: ['Read the label', 'Voltage, wattage and connector', 'USB-C charging', 'Warning signs'],
    readTime: '4 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'Laptop Charger Voltage: 19V, 20V, Watts and Pin Size',
    seoDescription: 'What is the voltage of a laptop charger? Most output 19 to 20 V. Learn how to read the label and match voltage, watts and connector before you buy.',
    image: '/images/accessories/laptop-charger-adapter.webp',
    excerpt: 'A plug that fits is not enough. Voltage, wattage and connector all have to suit your laptop.',
    content: `A charger that fits the socket can still be the wrong one. Check three things before you buy.

**Quick answer:** most laptop chargers output between **19 V and 20 V**. USB-C laptop chargers can switch between several voltages, up to 20 V. Always match the voltage printed on your old charger.

## Read the label

Your old adapter has a small label with an **output** line, for example 19 V and 3.42 A. Voltage multiplied by current gives the wattage, about 65 W in that example. Photograph the label. If the adapter is lost, look up the laptop's exact model number.

## What has to match

| Item | Rule |
| --- | --- |
| Voltage (V) | Match the original |
| Wattage (W) | Same or higher. A lower one may charge slowly or not at all |
| Connector | Same size and shape, including the centre pin |

A higher current rating is safe at the correct voltage, because the laptop only draws what it needs.

## USB-C charging

Some laptops charge through USB-C using Power Delivery. Not every USB-C port accepts charging, and a phone charger is usually too weak. Check the laptop's manual and use a charger and cable rated for the wattage.

## Stop using a charger if

- The cable is cut or bare wire shows
- It smells burnt, sparks or has swollen
- It becomes too hot to hold

If a good charger still does not charge the laptop, the port, battery or board may be at fault. See [laptop not charging or turning on](/blog/laptop-not-charging-or-turning-on-nepal).

## Where to ask

${ask}`,
    faqs: [
      { question: 'What is the voltage of a laptop charger?', answer: 'Most laptop chargers output 19 V to 20 V, with the exact figure printed on the label. Match it to your old charger.' },
      { question: 'Can I use a higher watt laptop charger?', answer: 'Yes, if the voltage and connector match. The laptop draws only the power it needs.' },
      { question: 'Can a phone charger charge a laptop?', answer: 'Usually not. Most are too weak, and only some laptops charge through USB-C.' }
    ]
  },
  {
    ...common,
    id: 'laptop-acc-2',
    title: 'SSD vs HDD and RAM: Which Laptop Upgrade First?',
    h1: 'SSD or more RAM: which laptop upgrade comes first',
    slug: 'ssd-vs-hdd-ram-upgrade-guide-nepal',
    primaryQuery: 'ssd vs hdd',
    secondaryQueries: ['laptop ram upgrade', 'ssd price in nepal', 'make old laptop faster'],
    targetAudience: 'Owners of a slow laptop or desktop.',
    problemSolved: 'Helps decide between an SSD and RAM and lists the compatibility checks.',
    outline: ['SSD or HDD', 'When RAM helps', 'Compatibility', 'Before you upgrade'],
    readTime: '5 min read',
    seoTitle: 'SSD vs HDD and RAM Upgrade Guide for Laptops',
    seoDescription: 'SSD vs HDD, SATA vs NVMe, and how much RAM you need. What to check before upgrading an old laptop, and what to back up first.',
    image: '/images/accessories/laptop-ram-modules.webp',
    excerpt: 'If a laptop with a hard disk is slow to start, an SSD is usually the first upgrade to consider.',
    content: `## SSD or HDD

A hard disk (HDD) stores data on spinning platters. A solid state drive (SSD) has no moving parts, so the computer starts and opens programs much faster. HDDs still suit cheap bulk storage.

If your laptop starts from an HDD and takes minutes to become usable, an SSD is usually the biggest single improvement.

## When RAM helps

More RAM helps when many browser tabs or programs are open and the computer keeps freezing or switching slowly. As a rough guide, 8 GB suits study and office work, and 16 GB suits editing, programming and heavier use. Check memory use in Task Manager before you buy.

## Check compatibility

- **Drive type:** 2.5 inch SATA, M.2 SATA and M.2 NVMe are not all interchangeable
- **RAM type:** DDR3, DDR4 and DDR5 do not fit each other's slots
- **Size:** laptops use shorter SO-DIMM modules than desktops
- **Soldered memory:** many thin laptops cannot take more RAM at all

## Before you upgrade

Back up your files. A new drive is empty until the system is installed or cloned onto it. If the laptop also overheats, read [why a laptop gets slow or hot](/blog/laptop-slow-or-overheating-causes-fixes-nepal).

## Where to ask

${ask}`,
    faqs: [
      { question: 'Should I upgrade RAM or SSD first?', answer: 'With a hard disk, usually the SSD. If you already have an SSD and memory is often full, add RAM.' },
      { question: 'Will upgrading delete my files?', answer: 'Adding RAM does not. Changing the drive needs your files copied or restored, so back them up first.' }
    ]
  },
  {
    ...common,
    id: 'laptop-acc-3',
    title: 'Choosing a Laptop Bag, Cooling Pad, Keyboard and Mouse',
    h1: 'How to choose a laptop bag, cooling pad, keyboard and mouse',
    slug: 'how-to-choose-laptop-bag-cooling-pad-keyboard-mouse-nepal',
    primaryQuery: 'laptop accessories',
    secondaryQueries: ['laptop bag', 'laptop cooling pad', 'wireless mouse and keyboard'],
    targetAudience: 'Students and office users buying their first laptop accessories.',
    problemSolved: 'Lists what to check for each everyday accessory.',
    outline: ['Laptop bag', 'Cooling pad', 'Keyboard', 'Mouse'],
    readTime: '4 min read',
    seoTitle: 'Laptop Accessories Guide: Bag, Cooling Pad, Mouse',
    seoDescription: 'What to check before buying a laptop bag, cooling pad, keyboard or mouse: size, padding, fan power, wired or wireless and comfort.',
    image: '/images/accessories/laptop-backpack.webp',
    excerpt: 'Size for the bag, airflow for the cooling pad and comfort for the keyboard and mouse.',
    content: `## Laptop bag

Match the screen size, such as 14 or 15.6 inch, and check that the laptop actually fits. Look for a padded compartment raised off the bottom, strong zips and, for the monsoon, water-resistant fabric or a rain cover.

## Cooling pad

A pad or stand helps a warm laptop breathe. Choose one whose fans sit near your laptop's air intake, and remember it uses a USB port. It will not fix dust-blocked vents or a failing fan.

## Keyboard

- **Wired:** nothing to charge
- **Wireless:** tidier, needs batteries or charging
- Check the layout and whether you need a number pad

## Mouse

Pick a size that suits your hand. A basic optical mouse is enough for study and office work. For wireless models, check whether it uses a USB receiver or Bluetooth, and that your laptop has a free port if needed.

## Where to ask

${ask}`,
    faqs: [
      { question: 'Do cooling pads really work?', answer: 'They can lower temperature a little by adding airflow. They do not repair blocked vents or a faulty fan.' },
      { question: 'Wired or wireless mouse?', answer: 'Wired never needs charging. Wireless is easier to carry and leaves less clutter.' }
    ]
  },
  {
    ...common,
    id: 'laptop-acc-4',
    title: 'Printer, Ink and Wi-Fi Router Buying Basics',
    h1: 'Printer, ink and Wi-Fi router buying basics',
    slug: 'printer-ink-and-wifi-router-buying-basics-nepal',
    primaryQuery: 'printer price in nepal',
    secondaryQueries: ['ink tank printer vs laser', 'wifi router for home', 'lan cable cat6'],
    targetAudience: 'Homes, students and small offices in Nepal.',
    problemSolved: 'Compares printer types and explains the router and cable choices.',
    outline: ['Ink tank, cartridge or laser', 'Buying ink', 'Router', 'LAN cable'],
    readTime: '5 min read',
    seoTitle: 'Printer and Wi-Fi Router Buying Guide Nepal',
    seoDescription: 'Ink tank vs cartridge vs laser printers, how to buy the right ink, and what to check in a Wi-Fi router and LAN cable.',
    image: '/images/accessories/printer-ink-bottles.webp',
    excerpt: 'Think about running cost before the printer price, and room layout before the router.',
    content: `## Ink tank, cartridge or laser

| Type | Suits | Keep in mind |
| --- | --- | --- |
| Ink tank | Regular colour printing | Higher first cost, cheaper refills |
| Cartridge inkjet | Occasional printing | Low first cost, refills add up |
| Laser | Many black text pages | Toner costs more at once but prints many pages |

Inkjet nozzles can dry out if unused for weeks, so print a page now and then.

## Buying ink

Note the exact printer model and match the ink or cartridge code to it. The wrong ink can block the print head, and refills not approved by the maker can affect warranty.

## Wi-Fi router

Check the Wi-Fi standard (Wi-Fi 5 or Wi-Fi 6), whether it is dual band (2.4 and 5 GHz), and whether your internet provider allows your own router. Thick walls and extra floors reduce signal, so place the router centrally.

## LAN cable

Cat5e handles 1 Gbps and suits most homes. Cat6 gives more headroom. A cable is steadier than Wi-Fi for desktops and cameras. Measure the route and allow some extra length.

## Where to ask

${ask}`,
    faqs: [
      { question: 'Which printer is cheapest to run?', answer: 'For frequent colour printing an ink tank printer usually is. For many black text pages, compare it with a laser printer.' },
      { question: 'Is Cat6 better than Cat5e?', answer: 'Cat6 has more headroom, but Cat5e is enough for 1 Gbps home networks.' }
    ]
  }
];
