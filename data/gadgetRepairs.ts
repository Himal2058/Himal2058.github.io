import type { MediaVideo } from '@/components/BenchMedia';

export interface GadgetRepairService {
  id: string;
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  fullDescription: string;
  estimatedPriceRange: string;
  turnaroundTime: string;
  commonSymptoms: string[];
  diagnosticProcess: string[];
  warrantyDetails: string;
  supportedModels: string[];
  faqs: { question: string; answer: string }[];
  image: string;
  gallery?: { src: string; alt: string; caption: string }[];
  /** Optional short clips shown with the gallery. */
  videos?: MediaVideo[];
}

/**
 * Repair enquiries beyond phones: game consoles, audio, power, toys and general
 * small electronics. These are deliberately separate from mobile-repair so the
 * two service families stay clear for both people and search engines/LLMs.
 */
export const gadgetRepairServices: GadgetRepairService[] = [
  {
    id: 'gadget-xbox',
    slug: 'xbox-repair',
    title: 'Xbox Repair in Itahari, Morang & Sunsari',
    h1: 'Xbox repair in Itahari, Morang and Sunsari',
    seoTitle: 'Xbox Repair in Itahari | Morang & Sunsari',
    seoDescription: 'Xbox One and Series X/S repair enquiries in Itahari, Morang and Sunsari. HDMI, power, disc, overheating and controller faults checked.',
    shortDescription: 'Xbox One and Series X/S enquiries: no power, HDMI failure, disc drive faults, overheating and controller problems.',
    fullDescription: `Xbox owners in Morang and Sunsari have contacted our shop about console faults, including Xbox One and Series X/S units. We assess the console at our workshop in Sundarharaincha-4, on the highway between Itahari and Biratnagar, and explain what we find before any work starts.

Common Xbox problems we are asked about include a console that will not power on, no picture over HDMI, a disc drive that will not read or eject, overheating and loud fan noise, and controllers with drift or charging faults. Some of these are simple connection or settings issues; others need the console opened, cleaned and tested on the bench.

We ask for the exact model, a description of what happens, and a short video or photo if possible before you travel. Customers from Itahari, Dharan, Biratnagar, Morang and Sunsari can confirm availability on WhatsApp first. If a part is not in stock, we tell you before we order it.

We do not promise that every console can be revived. What we do promise is an honest bench assessment, a clear price before we open anything, and a tested return with a written note of what was done. That is why people bring us devices other shops have given up on.`,
    estimatedPriceRange: 'रू 800 to 8,500',
    turnaroundTime: 'Same day for common faults; 2–5 days if parts are ordered',
    commonSymptoms: [
      'Console does not power on or shows no light',
      'No picture or sound over HDMI',
      'Disc drive will not read, load or eject discs',
      'Overheating, loud fan or sudden shutdown during play',
      'Controller drift, dead buttons or charging faults'
    ],
    diagnosticProcess: [
      'Check power supply, cable and HDMI path before opening the case',
      'Open the console, clean dust and inspect the board under magnification',
      'Test the disc drive, fan and ports with a known-good TV and cable',
      'Quote the part and labour; start paid work only after you agree',
      'Run a play test and explain the warranty note before handover'
    ],
    warrantyDetails: 'Warranty depends on the part replaced and the fault; the terms are printed on the handover slip.',
    supportedModels: ['Xbox One', 'Xbox One S', 'Xbox One X', 'Xbox Series S', 'Xbox Series X', 'Xbox controllers'],
    faqs: [
      {
        question: 'Do you repair Xbox consoles from Morang and Sunsari?',
        answer: 'Yes. We have taken Xbox repair enquiries from customers in Morang and Sunsari. Message the model and the fault on WhatsApp first so we can confirm what we can assess before you travel to Sundarharaincha.'
      },
      {
        question: 'Can you fix an Xbox with no HDMI output?',
        answer: 'Often. We first test the cable and TV port, then check the console HDMI output on the bench. If the output chip or port has failed, we quote the repair before ordering parts.'
      },
      {
        question: 'Is it worth repairing a console that overheats?',
        answer: 'Usually yes. Dust buildup and a failing fan are common and often affordable to clean or replace. We test temperatures after cleaning and tell you if the board shows deeper damage.'
      }
    ],
    image: '/images/xbox-controller-repair.webp',
    gallery: [
      { src: '/images/xbox-controller-repair.webp', alt: 'Xbox controller opened for repair', caption: 'Xbox controller being opened for button and stick repair.' },
      { src: '/images/xbox-console-board-repair.webp', alt: 'Game console circuit board being repaired on a workbench', caption: 'Illustrative example of console board work. We check power, HDMI and disc-drive faults before quoting.' }
    ],
    videos: [{
        src: '/videos/console-board-repair-demo.mp4',
        poster: '/images/posters/console-board-repair-demo.webp',
        title: 'Console motherboard repair demonstration',
        caption: 'Illustrative clip of console board work with a controller on the bench.',
        portrait: true
      }]
  },
  {
    id: 'gadget-playstation',
    slug: 'playstation-repair',
    title: 'PlayStation Repair in Itahari, Morang & Sunsari',
    h1: 'PlayStation repair in Itahari, Morang and Sunsari',
    seoTitle: 'PlayStation Repair in Itahari | PS4 & PS5, Morang',
    seoDescription: 'PS4 and PS5 repair enquiries in Itahari, Morang and Sunsari. HDMI, power, disc drive, overheating and controller faults assessed at Sundarharaincha.',
    shortDescription: 'PS4 and PS5 enquiries: no display, power faults, disc drive problems, overheating and controller drift.',
    fullDescription: `PlayStation owners around Itahari, Morang and Sunsari have called and messaged us about console problems, especially PS4 and PS5 units. We take enquiries at our repair workshop in Sundarharaincha-4 and explain what we can assess before you bring the console in.

The faults we are most often asked about are a console with no picture over HDMI, a unit that will not switch on, a disc drive that makes noise or refuses discs, overheating and shutdown during games, and DualShock or DualSense controllers with stick drift or charging faults. We check the simple causes first — cables, TV input, power lead — before quoting the more complicated ones.

Send the exact model (PS4, PS4 Pro, PS5 disc or digital edition), what happens and when it started, plus a photo or short video if you have one. Customers from Itahari, Dharan, Biratnagar, Morang and Sunsari can confirm the part and timing on WhatsApp before travelling.

Our approach is straightforward: a bench check, a price you approve, and a tested console back with a written handover note. If a console is beyond practical repair, we say so rather than spending your money on it.`,
    estimatedPriceRange: 'रू 800 to 9,500',
    turnaroundTime: 'Same day for common faults; 2–5 days if parts are ordered',
    commonSymptoms: [
      'No picture or sound on HDMI',
      'Console will not power on or rests in standby',
      'Disc drive noise, click or read failure',
      'Overheating, loud fan or shutdown while gaming',
      'Controller drift, dead buttons or charge faults'
    ],
    diagnosticProcess: [
      'Test power lead, HDMI cable and TV input with known-good parts',
      'Open the case, clean dust and inspect the board',
      'Check the disc drive, fan and HDMI port on the bench',
      'Quote the work; start only after you approve the price',
      'Play-test the console and explain the handover warranty'
    ],
    warrantyDetails: 'Warranty depends on the part replaced and the fault; the terms are printed on the handover slip.',
    supportedModels: ['PlayStation 4', 'PlayStation 4 Pro', 'PlayStation 5 disc edition', 'PlayStation 5 digital edition', 'DualShock 4', 'DualSense controllers'],
    faqs: [
      {
        question: 'Do you repair PS4 and PS5 consoles from Morang and Sunsari?',
        answer: 'Yes. We have received PS4 repair calls from Morang and Sunsari and take PS4 and PS5 enquiries from the wider Itahari area. Message the model and symptom first so we can confirm availability.'
      },
      {
        question: 'My PS4 has no HDMI picture. Can you fix it?',
        answer: 'We test the cable and TV port first, then the console HDMI output on the bench. Many no-display faults are resolved by cleaning or replacing the port; we quote before ordering anything.'
      },
      {
        question: 'Is a PS5 disc drive repair possible?',
        answer: 'It depends on the fault. We inspect the drive mechanism and board connection, then tell you whether cleaning, a part, or replacement is the sensible option.'
      }
    ],
    image: '/images/playstation-repair-gloves.webp',
    gallery: [
      { src: '/images/playstation-bench-repair.webp', alt: 'PlayStation console repair on the workbench', caption: 'A console opened on the bench while a technician works on the board.' },
      { src: '/images/playstation-board.webp', alt: 'PlayStation motherboard on an anti-static mat', caption: 'PlayStation board on the anti-static mat during diagnosis.' },
      { src: '/images/console-board-repair.webp', alt: 'Game console internal board exposed', caption: 'Internal board exposed for cleaning and component testing.' },
      { src: '/images/playstation-board-rework.webp', alt: 'PlayStation motherboard being reworked with a hot-air tool', caption: 'Illustrative board-level rework on a PlayStation board, the kind of fault we assess on the bench.' }
    ],
    videos: [{
        src: '/videos/console-board-repair-demo.mp4',
        poster: '/images/posters/console-board-repair-demo.webp',
        title: 'Console motherboard repair demonstration',
        caption: 'Illustrative clip of console board work with a controller on the bench.',
        portrait: true
      }]
  },
  {
    id: 'gadget-speaker',
    slug: 'speaker-repair',
    title: 'Speaker & Audio Repair in Itahari',
    h1: 'Speaker and audio repair in Itahari and Morang',
    seoTitle: 'Speaker Repair in Itahari | Bluetooth & Home Audio',
    seoDescription: 'Bluetooth speaker, soundbar and home audio repair in Itahari and Morang. No power, no sound, distortion or pairing faults assessed.',
    shortDescription: 'Bluetooth speakers, soundbars and audio systems: no power, no sound, distortion, pairing and charging faults.',
    fullDescription: `Speakers and audio gear are among the most common non-phone devices brought to our workshop in Sundarharaincha. We take enquiries about Bluetooth speakers, home audio systems, soundbars and wired speakers from Itahari, Morang, Dharan and Biratnagar.

Typical problems include a speaker that will not charge or switch on, powers on but produces no sound, distorted or weak output, a Bluetooth connection that drops or will not pair, and loose USB or aux ports. Some are solved with cleaning and a cable test; others need the amplifier board or battery replaced.

Send the brand and model, how the fault started, and whether the device is portable or mains-powered. A photo of the label and the port helps us confirm the part before you travel. We give an estimate first and start paid work only after you agree.

We test audio at the counter before handover so you know the repair actually worked. If a speaker is not worth the cost of parts, we will tell you honestly.`,
    estimatedPriceRange: 'रू 500 to 5,500',
    turnaroundTime: 'Same day for many faults; 1–3 days for ordered parts',
    commonSymptoms: [
      'Will not charge or switch on',
      'Powers on but no sound from one or both channels',
      'Distorted, crackling or very weak output',
      'Bluetooth will not pair or drops connection',
      'Loose USB-C, aux or charging port'
    ],
    diagnosticProcess: [
      'Test the charger, cable and input source with known-good parts',
      'Check the battery, amplifier board and speaker drivers',
      'Clean ports and test Bluetooth pairing and audio output',
      'Quote part and labour before opening the case further',
      'Play-test at the counter and explain the warranty'
    ],
    warrantyDetails: 'Depends on the part replaced; stated on the handover slip.',
    supportedModels: ['Bluetooth speakers', 'Soundbars', 'Home theatre speakers', 'Wired PC speakers', 'Portable party speakers', 'Wireless earbuds and headphones'],
    faqs: [
      {
        question: 'Can you repair a Bluetooth speaker with no sound?',
        answer: 'Often yes. We check the input source, battery and amplifier board, then quote the repair. We test audio before you collect it.'
      },
      {
        question: 'Do you take speaker repairs from outside Itahari?',
        answer: 'Yes, from Morang, Sunsari, Dharan and Biratnagar. Message the model and fault first to confirm what we can assess.'
      }
    ],
    image: '/images/jbl-speaker-repair.webp',
    gallery: [
{ src: '/images/shop/speaker-opened-drivers-repair.webp', alt: "Bluetooth speaker opened showing its drivers and enclosure", caption: "From our bench: a speaker opened to check the drivers and wiring" },

      { src: '/images/jbl-speaker-repair.webp', alt: 'JBL speakers being repaired at the workshop', caption: 'JBL portable speakers with an opened unit showing the internal driver and board.' },
      { src: '/images/marshall-speaker-repair.webp', alt: 'Marshall speaker opened showing its drivers', caption: 'A Marshall speaker opened to inspect the drivers and internal wiring.' },
      { src: '/images/jbl-earbuds-repair.webp', alt: 'JBL wireless earbuds opened for battery and driver repair', caption: 'From our bench: JBL true wireless earbuds opened to check the cell, drivers and charging contacts.' }
    ]
  },
  {
    id: 'gadget-power-bank',
    slug: 'power-bank-repair',
    title: 'Power Bank Repair in Itahari',
    h1: 'Power bank repair and diagnostics in Itahari',
    seoTitle: 'Power Bank Repair in Itahari | Fault Diagnostics',
    seoDescription: 'Power bank repair enquiries in Itahari and Morang. Not charging, weak output, swollen cells and port faults checked at our Sundarharaincha workshop.',
    shortDescription: 'Power banks that will not charge, hold little capacity or have damaged ports and swollen cells.',
    fullDescription: `Power banks are carried every day in Itahari, Morang and Sunsari, and they fail in predictable ways. We take enquiries about units that will not charge, hold only a fraction of their rated capacity, have loose USB ports, or show a swollen or hot case.

A swollen power bank is a safety issue. Stop using it and do not charge it; bring it in so we can inspect it. For other faults we test the input and output ports with a power meter, check the charge controller and measure the cell voltage before deciding whether a repair is sensible.

Send the brand, capacity rating (for example 10,000mAh or 20,000mAh) and the symptom. We give an honest answer: sometimes a port or cable is the whole problem; sometimes the cells are worn and replacement is safer than repair.

We test output voltage and charging current before handover, and we explain any warranty on the work.`,
    estimatedPriceRange: 'रू 400 to 3,500',
    turnaroundTime: 'Same day for port and cable faults; 1–3 days for cell work',
    commonSymptoms: [
      'Will not charge from the wall adapter',
      'Charges a phone slowly or not at all',
      'Holds charge for a very short time',
      'Loose USB-A or USB-C port',
      'Swollen case, unusual heat or smell'
    ],
    diagnosticProcess: [
      'Test input and output ports with a known-good charger and cable',
      'Measure voltage and current at the USB output',
      'Inspect the case for swelling and check cell health',
      'Quote a safe repair or advise replacement',
      'Verify output after the repair before handover'
    ],
    warrantyDetails: 'Depends on the part replaced; stated on the handover slip. Swollen cells are not repaired.',
    supportedModels: ['10,000mAh power banks', '20,000mAh power banks', '65W laptop power banks', 'Wireless charging power banks'],
    faqs: [
      {
        question: 'Is it safe to keep using a swollen power bank?',
        answer: 'No. Stop charging it and keep it away from heat. Bring it in so we can inspect it and advise safe disposal or replacement.'
      },
      {
        question: 'Can a power bank that drains fast be repaired?',
        answer: 'Sometimes. We measure the cells and the charging circuit first. If the cells are worn, replacement is often safer and cheaper than chasing the fault.'
      }
    ],
    image: '/images/my-power-20000mah.jpg',
    gallery: [
      { src: '/images/power-bank-cell-testing.webp', alt: 'Power bank cells being tested with a multimeter', caption: 'Illustrative example of cell voltage testing. We measure cells and output before advising a repair.' },
      { src: '/images/power-bank-usb-board.webp', alt: 'Power bank USB output board being soldered', caption: 'From our bench: a power bank USB output board during component work.' }
    ],
    videos: [{
        src: '/videos/power-bank-charging-phone.mp4',
        poster: '/images/posters/power-bank-charging-phone.webp',
        title: 'Power bank charging a smartphone',
        caption: 'Illustrative clip of a power bank charging a phone.',
        portrait: true
      }]
  },
  {
    id: 'gadget-toys',
    slug: 'toy-repair',
    title: 'Kids Toy & Learning Kit Repair in Itahari',
    h1: 'Kids toy and learning kit repair in Itahari and Morang',
    seoTitle: 'Kids Toy Repair in Itahari | Electronic Toys & Kits',
    seoDescription: 'Electronic toy and learning kit repair enquiries in Itahari and Morang. Battery contacts, charging, switches, motors and wiring checked at Sundarharaincha.',
    shortDescription: 'Battery toys, remote cars and learning kits: contacts, charging, switches, motors and wiring faults.',
    fullDescription: `Children's electronic toys and learning kits stop working for simple reasons most of the time: a dead or corroded battery contact, a loose switch, a worn motor or a broken wire. We take repair enquiries from parents in Itahari, Morang, Sunsari, Dharan and Biratnagar.

We are careful with children's devices. We check the battery compartment for leakage first, test the switch and wiring, and only then look at the motor or board. A photo of the model label and a short note of what happened helps us confirm whether the part is available.

Many toys are repaired the same day if the part is in stock. If a toy is unsafe because of a damaged battery or exposed wire, we say so and suggest replacement rather than a risky fix.

Every repaired toy is tested before you collect it, and we explain what was done in plain language.`,
    estimatedPriceRange: 'रू 300 to 2,500',
    turnaroundTime: 'Same day for simple faults; 1–2 days for ordered parts',
    commonSymptoms: [
      'Will not switch on with fresh batteries',
      'Battery contacts corroded or bent',
      'Will not charge or the charge port is loose',
      'Motor runs weakly or stops',
      'Buttons or switches do not respond'
    ],
    diagnosticProcess: [
      'Check battery compartment and contacts for leakage or corrosion',
      'Test switches, wiring and motors with a multimeter',
      'Clean contacts or replace the faulty component',
      'Test the toy fully before handover',
      'Explain safety notes for children\'s use'
    ],
    warrantyDetails: 'Depends on the part replaced; stated on the handover slip.',
    supportedModels: ['Battery-powered toys', 'Remote-control cars', 'Learning and activity kits', 'Electronic musical toys', 'Walkie-talkies'],
    faqs: [
      {
        question: 'Can you repair a child\'s toy with corroded batteries?',
        answer: 'Often yes. We clean or replace the contacts and test the toy. If leakage has damaged the electronics, we explain the safer option before doing any work.'
      },
      {
        question: 'Do you repair toys from Morang and Sunsari?',
        answer: 'Yes. Send the toy type, model label and symptom on WhatsApp first so we can confirm availability before you travel.'
      }
    ],
    image: '/images/electronics-learning-kit.webp',
    gallery: [
      { src: '/images/toy-car-repair.webp', alt: 'Electronic toy car being repaired on a workbench', caption: 'Illustrative example of toy-car repair: battery contacts, switch, wiring and motor are checked first.' }
    ]
  },
  {
    id: 'gadget-almost-everything',
    slug: 'almost-anything-electronic-repair',
    title: 'Almost Any Electronic Device Repair',
    h1: 'Almost any electronic device repair in Itahari',
    seoTitle: 'Electronic Device Repair Itahari',
    seoDescription: 'Not sure it can be fixed? Himal Electronics in Sundarharaincha assesses small electronic devices. Send the model and fault for an honest answer.',
    shortDescription: 'Not sure if your device can be fixed? Send the model and fault — we assess almost any small electronic device honestly.',
    fullDescription: `People in Itahari, Morang and Sunsari often ask us the same question: "can you fix this?" Our answer is usually yes for small electronic devices, because most faults come down to power, connections, switches, batteries or a damaged board — all things a workshop can test.

We take enquiries for phones, tablets, consoles, speakers, power banks, toys, smart home devices, cameras, keyboards, small appliances and other everyday electronics. We do not promise that everything is repairable: a missing part, a sealed unit or a safety risk can make repair impractical. What we do promise is an honest answer after a bench check instead of a guess at the counter.

Send the device type, brand and model, the symptom, your town and a clear photo. We will tell you whether we can assess it, what the likely approach is, and whether you should bring it in or courier it after confirmation.

That is the reason customers bring devices to us after being told elsewhere that they cannot be fixed. We look at the actual fault, give a price before work starts, and test the device before handover.`,
    estimatedPriceRange: 'Depends on device and fault; estimate after inspection',
    turnaroundTime: 'Same day for many small devices; longer if parts are ordered',
    commonSymptoms: [
      'Device will not power on or charge',
      'No display, no sound or no connection',
      'Damaged ports, switches or buttons',
      'Battery or power supply faults',
      'Water or drop damage'
    ],
    diagnosticProcess: [
      'Identify the device, model and reported symptom',
      'Test power, ports and basic functions on the bench',
      'Decide whether a part, cleaning or board work is needed',
      'Quote price and timing; start only after approval',
      'Test the repaired function and explain the warranty'
    ],
    warrantyDetails: 'Depends on the device and part; stated on the handover slip.',
    supportedModels: ['Phones and tablets', 'Game consoles', 'Speakers and audio gear', 'Power banks', 'Electronic toys', 'Smart home devices', 'Cameras', 'Keyboards and mice', 'Small household electronics'],
    faqs: [
      {
        question: 'Can you really repair almost anything electronic?',
        answer: 'We assess almost any small electronic device. Most faults are power, connection, battery or board problems we can test. If a part is unavailable or a repair is unsafe, we tell you honestly rather than taking your money.'
      },
      {
        question: 'I was told my device cannot be fixed. Should I still ask you?',
        answer: 'Yes. Send the device type, model and fault on WhatsApp. A second bench assessment often finds a practical repair, and if it cannot be fixed we will say so.'
      },
      {
        question: 'Do you accept devices from outside Morang and Sunsari?',
        answer: 'Yes, from Itahari, Dharan, Biratnagar and elsewhere in Nepal. Confirm courier and return arrangements before sending a device.'
      }
    ],
    image: '/images/pc-board-teardown.webp',
    gallery: [
{ src: '/images/shop/nikon-camera-repair-enquiry.webp', alt: "Nikon bridge camera brought in for repair assessment", caption: "From our bench: a Nikon camera brought in for assessment" },
{ src: '/images/shop/nikon-camera-body-inspection.webp', alt: "Nikon camera body inspected from the side", caption: "From our bench: inspecting a camera body before opening it" },
{ src: '/images/shop/gimbal-stabilizer-opened-boards.webp', alt: "Camera gimbal stabilizer opened with its boards exposed", caption: "From our bench: a gimbal stabilizer opened to check its boards" },
{ src: '/images/shop/gimbal-stabilizer-ribbon-cables.webp', alt: "Gimbal stabilizer internals showing the ribbon cables between boards", caption: "From our bench: checking the ribbon cables inside a gimbal" },
{ src: '/images/shop/electronic-circuit-board-repair.webp', alt: "Small electronic circuit board on the repair bench", caption: "From our bench: a small circuit board under inspection" },

      { src: '/images/pc-board-teardown.webp', alt: 'Computer motherboard and components laid out for repair', caption: 'A board-level teardown — the kind of work we assess for many small electronic devices.' },
      { src: '/images/shop-gadgets-display.webp', alt: 'Range of small gadgets and accessories in the shop', caption: 'Everyday gadgets and accessories from the shop range.' },
      { src: '/images/small-device-cell-repair.webp', alt: 'Small coin-cell device opened for battery replacement', caption: 'Illustrative example of small-device cell work, including key fobs and trackers.' },
      { src: '/images/smartwatch-battery-repair.webp', alt: 'Smartwatch opened showing its internal battery', caption: 'Illustrative example of smartwatch battery and internal inspection.' },
      { src: '/images/oscilloscope-motherboard-testing.webp', alt: 'Technician testing a motherboard with an oscilloscope probe', caption: 'Illustrative: oscilloscope testing of a circuit board.' },
      { src: '/images/multimeter-power-board-testing.webp', alt: 'Technician testing a power board with multimeter probes', caption: 'Illustrative: multimeter testing of a power board.' },
      { src: '/images/tv-power-board-repair.webp', alt: 'TV power board on the repair bench', caption: 'Illustrative: a TV power board under repair.' }
    ]
  }
];

export function getGadgetRepairBySlug(slug: string): GadgetRepairService | undefined {
  return gadgetRepairServices.find(s => s.slug === slug);
}
