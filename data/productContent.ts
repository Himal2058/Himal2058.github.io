export interface ProductContent {
  intro: string[];
  faqs: { question: string; answer: string }[];
  updatedDate: string;
}

/**
 * Extended copy for product pages, keyed by product slug.
 *
 * The base product records stay short so cards and listings remain scannable.
 * These paragraphs and FAQs are only rendered on the detail page, giving each
 * product enough unique prose to stand on its own in search results.
 */
export const productContent: Record<string, ProductContent> = {
  'redmi-note-13-8gb-256gb': {
    intro: [
      'The Redmi Note 13 is aimed at people who want a bright screen and a reliable battery without paying flagship prices. The 6.67-inch AMOLED panel runs at 120Hz, so scrolling and typing feel smoother than a standard 60Hz phone, and the 108MP main camera captures usable detail in daylight.',
      'The 5000mAh cell comfortably covers a day of calls, messaging and video, and the 33W charger in the box tops it up faster than the older 18W standard. With 8GB of RAM and 256GB of storage, there is room for several years of photos and apps without reaching for a microSD card. This unit is MDMS registered and carries the official brand warranty.'
    ],
    faqs: [
      {
        question: 'Does the Redmi Note 13 support 5G in Nepal?',
        answer: 'This is the 4G variant, which works on NTC, Ncell and Smart Cell 4G networks. Ask the shop if you specifically need a 5G model.'
      },
      {
        question: 'Is the charger included in the box?',
        answer: 'Yes, the unit includes a 33W fast charger and cable. The shop can test charging speed at the counter before you leave.'
      },
      {
        question: 'How much storage is actually free?',
        answer: 'The 256GB figure is the raw capacity. After the operating system and pre-installed apps, expect roughly 230GB of usable space.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'samsung-galaxy-a15-5g': {
    intro: [
      'The Galaxy A15 5G is a steady everyday phone rather than a specification showcase. Samsung pairs a 6.5-inch Super AMOLED screen with the Dimensity 6100+ chip, which keeps menus, maps and messaging responsive without running hot during light use.',
      'The practical advantage is Samsung support: One UI updates and security patches arrive through the official channel, and Knox adds a layer of device security that matters if you use the phone for banking. The 5000mAh battery and 25W charging are ordinary but dependable, and the 50MP main camera handles daylight photos well.'
    ],
    faqs: [
      {
        question: 'Is this the 5G model?',
        answer: 'Yes. The Galaxy A15 5G supports 5G where the network is available, and also works normally on 4G networks across Nepal.'
      },
      {
        question: 'Does Samsung provide a charger in the box?',
        answer: 'Samsung does not include a wall adapter with this model. The shop can supply a compatible 25W USB-C charger separately.'
      },
      {
        question: 'How long will it receive updates?',
        answer: 'Samsung publishes a defined update schedule for Galaxy A-series models. Ask at the counter for the current support window for this exact model.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'apple-iphone-15-128gb': {
    intro: [
      'The iPhone 15 is the model most people should consider first in the current Apple range. It moves to USB-C, adds the Dynamic Island, and uses a 48MP main sensor that produces a usable 2x crop without a second lens. The A16 Bionic chip still handles games, video editing and multitasking without strain.',
      'This is an official MDMS-registered unit with a VAT bill, so it will keep working on Nepali networks and can be serviced through the authorised route. The 128GB model suits people who stream most of their media; if you record a lot of video, ask about the 256GB option instead.'
    ],
    faqs: [
      {
        question: 'Is this iPhone MDMS registered?',
        answer: 'Yes. The shop checks the IMEI on the NTA MDMS portal in front of you before payment, and the VAT bill matches the handset.'
      },
      {
        question: 'Does the box include a charger?',
        answer: 'No. Apple includes a USB-C cable but no wall adapter. A compatible USB-C PD charger is available separately.'
      },
      {
        question: 'Can I use a Nepali SIM without issues?',
        answer: 'Yes. The phone is factory unlocked and registered for Nepal, so NTC, Ncell and Smart Cell SIMs work normally.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'anc-wireless-earbuds-pro': {
    intro: [
      'These true wireless earbuds are built for noisy commutes and busy rooms. Up to 30dB of active noise cancellation reduces engine, fan and traffic rumble, while the call microphones use environmental noise cancellation to keep your voice clearer on the other end.',
      'Battery life reaches about 36 hours when you count the charging case, and a short top-up is usually enough for a day of listening. A low-latency gaming mode helps when watching video or playing on a phone, and the IPX5 rating covers sweat and light rain. The shop lets you test fit and call quality before buying.'
    ],
    faqs: [
      {
        question: 'Do these earbuds work with iPhone?',
        answer: 'Yes. They pair over standard Bluetooth with Android, iPhone, tablets and laptops. Some app-specific features may differ by platform.'
      },
      {
        question: 'How long do the earbuds last on one charge?',
        answer: 'Single-charge playtime depends on volume and ANC use. The combined figure with the case is up to 36 hours; expect fewer hours at high volume with ANC on.'
      },
      {
        question: 'Can I use one earbud at a time?',
        answer: 'Most models in this range support single-bud use for calls. Ask the shop to demonstrate it with the pair you buy.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '65w-gan-fast-wall-charger': {
    intro: [
      'A 65W GaN charger replaces a laptop brick and a phone adapter with one compact unit. Gallium nitride allows the components to run cooler and fit into a smaller body, so it is practical to keep in a bag or share between devices at a desk.',
      'The USB-C port delivers up to 65W Power Delivery for compatible laptops, while the USB-A port handles a phone or accessory at up to 18W. Built-in over-voltage, over-current and temperature protection guard against the sort of surges that are common during Nepal\'s monsoon-season power fluctuations. The charger supports PD 3.0, QC 4.0+ and PPS, covering most modern phones and laptops.'
    ],
    faqs: [
      {
        question: 'Will 65W damage my phone?',
        answer: 'No. USB Power Delivery negotiates the voltage and current the phone requests, so the charger only supplies what the device accepts.'
      },
      {
        question: 'Can it charge a MacBook Air?',
        answer: 'Yes, a MacBook Air that charges over USB-C will work at its supported rate. Larger laptops may charge more slowly or need a higher-wattage adapter.'
      },
      {
        question: 'Does it work with Samsung Super Fast Charging?',
        answer: 'It supports PPS, which many Samsung phones use for Super Fast Charging. The exact speed depends on the phone model and cable.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '100w-braided-usbc-cable-2m': {
    intro: [
      'The cable is often the bottleneck in a fast-charging setup. This 2-metre USB-C to USB-C cable is rated for 100W Power Delivery and includes an E-Marker chip that tells the charger how much current it can safely carry, so a compatible laptop or phone is not limited by the cable.',
      'The nylon braid and reinforced joints are designed for daily plugging, bending and carrying. Data transfer runs at 480Mbps, which is fine for phone backups and general file transfers but not intended as a high-speed video or storage cable. It works with USB-C phones, tablets, power banks and laptops.'
    ],
    faqs: [
      {
        question: 'Will this cable fast-charge my iPhone?',
        answer: 'Yes, when paired with a USB-C PD charger and the correct USB-C to Lightning or USB-C cable for your iPhone model.'
      },
      {
        question: 'Does it support video output?',
        answer: 'No. This is a charging and USB 2.0 data cable, not a DisplayPort or Thunderbolt cable.'
      },
      {
        question: 'Is 2 metres too long for fast charging?',
        answer: 'Length adds some resistance, but a 100W E-Marker cable is designed to handle it. Use a shorter cable if you want the absolute maximum rate.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'bluetooth-calling-amoled-smartwatch': {
    intro: [
      'This smartwatch is for people who want calls and notifications without reaching for the phone. The 1.43-inch AMOLED display is bright enough to read outdoors and supports an always-on mode, while the built-in speaker and microphone let you answer calls from the wrist within Bluetooth range.',
      'Health tracking covers heart rate, blood oxygen and sleep, and the watch is rated IP68 for dust and water resistance. Battery life runs up to about seven days with normal use, dropping if you leave the always-on display enabled. It pairs with both Android and iPhone, though some features are more complete on Android.'
    ],
    faqs: [
      {
        question: 'Can I make calls without my phone?',
        answer: 'No. This is a Bluetooth calling watch, so the paired phone must be within range. It does not have its own SIM or cellular connection.'
      },
      {
        question: 'Is it safe to wear in the shower?',
        answer: 'IP68 handles splashes and brief immersion, but hot water and soap can degrade the seal over time. It is better to remove it before showering.'
      },
      {
        question: 'Does it track sleep accurately?',
        answer: 'It estimates sleep stages using movement and heart rate. Treat the figures as trends rather than medical measurements.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'outdoor-16w-waterproof-bluetooth-speaker': {
    intro: [
      'This speaker is designed to be carried rather than parked on a shelf. The 16W dual-driver setup with bass radiators produces more low end than its size suggests, and the IPX7 rating means rain, splashes and an accidental dip will not end the session.',
      'Battery life reaches up to 20 hours at moderate volume, and the speaker also accepts AUX and microSD input for sources without Bluetooth. Two units can be paired for wider stereo sound. It is a practical choice for picnics, small shops, rooftops and travel.'
    ],
    faqs: [
      {
        question: 'Can it be submerged in water?',
        answer: 'IPX7 means it can survive accidental immersion for a short time, but it is not designed for swimming or prolonged underwater use.'
      },
      {
        question: 'How loud is 16W?',
        answer: 'It fills a room or a small outdoor gathering comfortably. For a large open space, two paired speakers will give better coverage.'
      },
      {
        question: 'Does it have a microphone for calls?',
        answer: 'Speakerphone support varies by model. Ask the shop to confirm whether the unit you are buying has a built-in call microphone.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'smart-wifi-rgb-led-bulb-9w': {
    intro: [
      'This bulb is the lowest-effort way to add app and voice control to a room. It fits a standard B22 pin or E27 screw holder and connects directly to 2.4GHz Wi-Fi, so there is no hub, no rewiring and no new switch.',
      'At 9W it produces roughly the light of a 60W incandescent bulb, with 16 million colours plus tuneable warm to cool white. Schedules and timers are the features most people keep using: a light that comes on before wake-up or turns off after you leave is more useful than a colour cycle. It works with Google Home and Amazon Alexa through the Smart Life or Tuya app.'
    ],
    faqs: [
      {
        question: 'Does it need a hub or bridge?',
        answer: 'No. The bulb connects directly to a 2.4GHz Wi-Fi network and is controlled through the app.'
      },
      {
        question: 'Why will it not connect to my Wi-Fi?',
        answer: 'Most smart bulbs only support 2.4GHz networks. Make sure the phone is on the 2.4GHz band during setup and that the password is correct.'
      },
      {
        question: 'What happens if the wall switch is off?',
        answer: 'The bulb loses power and cannot be controlled from the app or voice assistant until the switch is turned back on.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '16a-smart-wifi-plug-energy-monitor': {
    intro: [
      'A 16A smart plug is the correct choice for high-draw appliances such as geysers, room heaters, water pumps and air conditioners. The heavier relay and fire-retardant housing are built to handle loads that would overload a standard 10A plug.',
      'Energy monitoring shows live voltage, current and monthly kWh, which helps you see what an appliance actually costs to run. Countdown timers and recurring schedules are useful for a geyser that only needs to run for 30 minutes, or a pump that should not be left on. The plug stores schedules on the device and resumes them after a power cut.'
    ],
    faqs: [
      {
        question: 'Can I use it with a 10A wall socket?',
        answer: 'The plug should match the socket and wiring rating. If the socket is only rated for 10A, do not run a 16A appliance through it.'
      },
      {
        question: 'Does the energy monitor work without internet?',
        answer: 'Local switching and stored schedules may continue, but live monitoring and remote control need an internet connection.'
      },
      {
        question: 'Is it safe for a water pump?',
        answer: 'A 16A plug can handle many domestic pumps, but check the motor rating and use a properly earthed socket.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '360-2k-smart-security-camera': {
    intro: [
      'A pan-tilt camera covers more of a room than a fixed lens. This model rotates 360 degrees horizontally and tilts vertically, and preset positions let you jump between the door, counter and seating area from the app.',
      'The 2K sensor records at 2304 x 1296, which is enough to recognise faces and number plates at close range. Human motion detection reduces false alerts from curtains and insects, and two-way audio lets you speak to a visitor or family member. Recording goes to a microSD card up to 256GB, so there is no mandatory monthly subscription.'
    ],
    faqs: [
      {
        question: 'Do I need a monthly cloud plan?',
        answer: 'No. The camera records locally to a microSD card. Cloud storage is optional, not required.'
      },
      {
        question: 'Can it see in the dark?',
        answer: 'Yes. It has infrared night vision up to about 10 metres and a full-colour night mode when there is some ambient light.'
      },
      {
        question: 'What happens if the internet goes down?',
        answer: 'Local recording may continue, but remote viewing and phone alerts need an active internet connection.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '20000mah-22-5w-fast-charging-power-bank': {
    intro: [
      'A 20,000mAh power bank is for long days away from an outlet: travel, load-shedding, field work or a full day of photography. This unit can recharge a typical phone four to five times, and the 22.5W output supports fast charging on many Android phones while the USB-C port delivers 20W Power Delivery for iPhones.',
      'The LED display shows the remaining percentage instead of four vague dots, which makes it easier to plan. It can charge up to three devices at once, and the capacity is within the limit allowed in hand luggage on most airlines. The circuit protection covers overcharge, over-discharge and short circuits.'
    ],
    faqs: [
      {
        question: 'Can I take it on a plane?',
        answer: 'At 74Wh it is under the common 100Wh cabin limit, but always confirm the rules of your airline before flying.'
      },
      {
        question: 'How many times will it charge my phone?',
        answer: 'A typical 5,000mAh phone gets roughly four full charges after conversion losses. Larger phones will get fewer.'
      },
      {
        question: 'Does it charge laptops?',
        answer: 'The USB-C port can deliver 20W, which is enough for a phone or tablet but not a laptop. Choose the 65W model for laptop charging.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '10000mah-ultra-slim-20w-power-bank': {
    intro: [
      'The 10,000mAh model is the one to carry when weight matters more than capacity. At about 180g and 14.5mm thick, it slips into a jacket pocket or a small bag without pulling on the fabric, and the matte finish resists fingerprints.',
      'Output is 20W USB-C Power Delivery plus 18W USB-A QC 3.0, enough to fast-charge most phones and top up earbuds or a watch. A low-current mode prevents small accessories from being charged too aggressively. Expect two to two and a half phone charges from a full pack.'
    ],
    faqs: [
      {
        question: 'Is 10,000mAh enough for a full day?',
        answer: 'For most phones it provides two or more charges, which covers a long day of travel or work away from an outlet.'
      },
      {
        question: 'Can it charge wireless earbuds?',
        answer: 'Yes. Use the low-current mode if the pack supports it, so the small battery is not overloaded.'
      },
      {
        question: 'Does it come with a cable?',
        answer: 'Bundle contents vary. Ask the shop whether a USB-C cable is included with the unit you are buying.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  '65w-laptop-power-bank-20000mah': {
    intro: [
      'This is a power bank for people who work from a laptop away from mains power. The 65W USB-C output can run a MacBook Air, Dell XPS, ThinkPad or other USB-C laptop, while the remaining ports charge a phone, tablet and accessories at the same time.',
      'The digital screen shows remaining percentage, output wattage and estimated time, which is more useful than guessing from a row of LEDs. The pack itself recharges at up to 60W, so a compatible charger refills it in under two hours. At 74Wh it stays within the common cabin-bag limit for most airlines.'
    ],
    faqs: [
      {
        question: 'Will it charge any laptop?',
        answer: 'It charges laptops that support USB-C Power Delivery. Older laptops with a barrel connector need a different solution.'
      },
      {
        question: 'How long does it run a laptop?',
        answer: 'That depends on the laptop\'s battery and workload. Expect roughly one extra laptop charge, less under heavy load.'
      },
      {
        question: 'Can I charge it and use it at the same time?',
        answer: 'Yes, it supports pass-through charging, though the available output may be lower while it is recharging itself.'
      }
    ],
    updatedDate: '2026-12-04'
  },
  'my-power-m12-10000mah-22-5w-power-bank': {
    intro: [
      'The MY POWER M12 is a 10,000mAh power bank for daily carry. It is rated for 22.5W fast charging and has a digital LED display that shows the exact remaining percentage, so you know when to recharge it.',
      'Expect roughly two charges for a typical phone, less for larger phones. The wattage printed on the pack is the maximum; actual speed depends on your phone and cable.'
    ],
    faqs: [
      {
        question: 'Does the M12 support fast charging?',
        answer: 'Yes, it is rated for 22.5W fast charging. Your phone must support a compatible fast charging protocol to reach that speed.'
      },
      {
        question: 'Is it allowed on flights?',
        answer: 'At 10,000mAh (about 37Wh) it is well under the common 100Wh cabin limit. Confirm your airline rules before flying.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'my-power-m259fc-20000mah-22-5w-power-bank': {
    intro: [
      'The MY POWER M259fc packs 20,000mAh into a black body with a digital percentage display. It is rated for 22.5W fast charging, which suits most Android phones and many iPhones.',
      'It can recharge a typical phone three to four times, which covers travel, load-shedding or a few days of light use.'
    ],
    faqs: [
      {
        question: 'How many charges will I get?',
        answer: 'A typical 5,000mAh phone gets around three to four charges after conversion losses.'
      },
      {
        question: 'Is 20,000mAh allowed on flights?',
        answer: '20,000mAh is about 74Wh, under the common 100Wh cabin limit. Always confirm with your airline.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'my-power-m512-50000mah-22-5w-power-bank': {
    intro: [
      'The MY POWER M512 is a 50,000mAh power bank for camping, long trips and extended power cuts. It supports 22.5W fast charging, has a digital percentage display and a carry strap.',
      'At this capacity it is heavy and bulky, so it is better suited to bags and vehicles than pockets.'
    ],
    faqs: [
      {
        question: 'Can I take a 50,000mAh power bank on a plane?',
        answer: 'No. At roughly 185Wh it is above the usual 100Wh cabin limit and most airlines do not allow it. Use it for road and home use.'
      },
      {
        question: 'Can it charge several devices?',
        answer: 'Yes, it has multiple output ports so several devices can charge together.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  '10000mah-power-bank-built-in-cables': {
    intro: [
      'This 10,000mAh power bank has charging cables stored in slots on the back, so you do not need to carry a separate cable. Connectors include Lightning for iPhone and Type-C for Android.',
      'Output is up to 15W, and a four-step LED indicator (25, 50, 75, 100%) shows the remaining battery.'
    ],
    faqs: [
      {
        question: 'Do I need my own cable?',
        answer: 'No, the cables are built in. A Type-C and a USB-A port are also available for other devices.'
      },
      {
        question: 'How many charges will I get?',
        answer: 'Around two charges for a typical phone.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'hoco-mini-10000mah-power-bank': {
    intro: [
      'The Hoco mini power bank is a compact 10,000mAh pack with built-in Lightning and Type-C cables and a carry loop, plus a Type-C port and a USB-A port for other cables.',
      'Output is up to 20W over Type-C, enough to fast-charge most phones. It comes in black and purple.'
    ],
    faqs: [
      {
        question: 'Is it fast charging?',
        answer: 'Yes, up to 20W through the Type-C port.'
      },
      {
        question: 'Does it work with iPhone?',
        answer: 'Yes, the built-in Lightning cable works with iPhones that use Lightning. Newer iPhones with USB-C can use the Type-C cable.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'ugreen-magnetic-wireless-power-bank': {
    intro: [
      'The UGREEN magnetic power bank clips onto the back of a compatible phone and charges wirelessly at up to 15W, so there is no cable to carry. A 20W USB-C port is also available for wired charging and for recharging the pack.',
      'LED dots show the remaining battery. Magnetic wireless charging is slower than a cable, so use USB-C when you need speed.'
    ],
    faqs: [
      {
        question: 'What is the capacity?',
        answer: '10,000mAh.'
      },
      {
        question: 'Which phones work?',
        answer: 'It suits iPhones with MagSafe-style magnets and other phones with magnetic wireless charging. A phone case without magnets may need a magnetic ring.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  '3-port-15w-power-bank': {
    intro: [
      'This black 5,000mAh power bank has one USB-C and two USB-A ports, so it can charge up to three devices together. Total output is up to 15W across the ports.',
      'It is a good fit for sharing power between a phone, earbuds and a watch. The 15W is shared, so each device charges slower when all three are connected.'
    ],
    faqs: [
      {
        question: 'How many charges will I get?',
        answer: 'Around one charge for a typical phone, which suits a day out.'
      },
      {
        question: 'Is it fast charging?',
        answer: 'Up to 15W total across all ports, which is standard charging rather than fast charging.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'anker-dual-usb-power-bank': {
    intro: [
      'This compact Anker 10,000mAh power bank has two USB-A output ports, so two devices can charge together, and a micro-USB port for recharging. Four blue LED dots show the remaining battery.',
      'It gives roughly two phone charges and is a simple, no-fuss bank for phones and earbuds.'
    ],
    faqs: [
      {
        question: 'What is the capacity?',
        answer: '10,000mAh.'
      },
      {
        question: 'How do I recharge it?',
        answer: 'Through the micro-USB input using a standard micro-USB cable and a phone charger.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'aukey-built-in-usbc-cable-power-bank': {
    intro: [
      'This Aukey 20,000mAh power bank has a USB-C cable attached to the body, so you can charge a phone without carrying a cable. A digital display shows battery status.',
      'Output is up to 30W Power Delivery, enough to fast-charge phones and tablets. It comes in black and white.'
    ],
    faqs: [
      {
        question: 'How many charges will I get?',
        answer: 'About three to four charges for a typical phone.'
      },
      {
        question: 'Can it charge a laptop?',
        answer: 'No. 30W suits phones and tablets; choose the 65W model for laptops.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'silicon-power-qs58-20000mah-power-bank': {
    intro: [
      'The Silicon Power QS58 is a 20,000mAh power bank in white or black with 20W Power Delivery. It can recharge a typical phone three to four times.',
      'It has a USB-C port and two USB-A ports for charging several devices.'
    ],
    faqs: [
      {
        question: 'Is it allowed on flights?',
        answer: '20,000mAh is about 74Wh, under the common 100Wh cabin limit. Confirm with your airline.'
      },
      {
        question: 'Which colour is in stock?',
        answer: 'Ask the shop, as stock varies between white and black.'
      }
    ],
    updatedDate: '2026-12-22'
  },
  'goboult-compact-power-bank': {
    intro: [
      'This compact Goboult 10,000mAh power bank has an LED display showing the exact battery percentage and a braided cable built into the body, with a loop for carrying.',
      'Output is up to 20W, enough to fast-charge most phones, and it gives about two charges.'
    ],
    faqs: [
      {
        question: 'What is the capacity?',
        answer: '10,000mAh.'
      },
      {
        question: 'Is the cable replaceable?',
        answer: 'The cable is built in. A Type-C and a USB-A port are also available for other cables.'
      }
    ],
    updatedDate: '2026-12-22'
  }
};

export function getProductContent(slug: string): ProductContent | undefined {
  return productContent[slug];
}
