export interface SubcategoryLink {
  href: string;
  label: string;
  description: string;
}

export interface SubcategoryContent {
  intro: string[];
  howToChoose: { title: string; text: string }[];
  related: SubcategoryLink[];
  faqs: { question: string; answer: string }[];
}

/**
 * Long-form copy for each product subcategory, keyed by route.
 *
 * These pages used to be little more than a product grid, which left Google
 * with almost nothing unique to index. The copy here explains what the
 * category is, how to choose within it, and where to go next, without
 * repeating the product descriptions word for word.
 */
export const subcategoryContent: Record<string, SubcategoryContent> = {
  '/mobile-phones/iphone': {
    intro: [
      'Apple iPhones sold at the counter are sealed, factory-unlocked units registered with the Nepal Telecommunications Authority MDMS system. That registration matters: an unregistered handset can lose mobile network access after a few weeks, no matter how good the price looked at the time. Every unit here is checked on the NTA portal in front of the customer before payment.',
      'The range covers current and recent models rather than a single shelf filler. If you mainly take photos, the larger sensor and 2x telephoto crop on newer models are the practical upgrade. If you mostly call, message and browse, a previous-generation iPhone still handles those tasks comfortably and costs considerably less.',
      'Buying locally also means the warranty conversation happens face to face. You get a VAT bill, the box IMEI matches the handset, and you can ask about screen protector fitting and a compatible USB-C adapter before you leave the shop.'
    ],
    howToChoose: [
      {
        title: 'Start with storage, not colour',
        text: 'Photos, videos and messaging apps fill storage faster than most people expect. 128GB is workable for light use, but 256GB gives more breathing room if you record video or keep music offline.'
      },
      {
        title: 'Check the model number and IMEI',
        text: 'Ask to see the IMEI on the box, in the phone settings, and on the MDMS portal. All three should match before you pay.'
      },
      {
        title: 'Decide on the charger separately',
        text: 'Recent iPhones ship without a wall adapter. Budget for a genuine or reputable USB-C PD charger so you are not relying on a slow spare.'
      }
    ],
    related: [
      {
        href: '/mobile-repair/iphone-repair',
        label: 'iPhone repair in Itahari',
        description: 'Screen, battery and charging port repairs for Apple handsets.'
      },
      {
        href: '/blog/check-phone-warranty-mdms-authenticity-nepal',
        label: 'How to verify warranty and MDMS',
        description: 'What to check before paying for any imported phone.'
      },
      {
        href: '/mobile-phones/android',
        label: 'Compare Android phones',
        description: 'See the Android range if you want more choice at a lower price.'
      }
    ],
    faqs: [
      {
        question: 'Do you provide a VAT bill with iPhones?',
        answer: 'Yes. Every iPhone comes with a VAT bill that matches the handset IMEI, which is what the manufacturer and MDMS checks expect to see.'
      },
      {
        question: 'Can I trade in my old phone?',
        answer: 'Trade-in depends on the model and condition. Send a photo of the handset and its battery health screen on WhatsApp and the shop will tell you whether it can be accepted.'
      },
      {
        question: 'Is the warranty handled locally?',
        answer: 'Warranty claims are supported with the bill and box. The shop helps with the paperwork and points you to the authorised service route for your model.'
      }
    ]
  },
  '/mobile-phones/android': {
    intro: [
      'Android covers a wide price range, and the differences that matter day to day are usually battery life, display quality, software update support and how much storage is left after the system files. The models on this shelf are chosen for people in Sunsari and Morang who need a dependable daily phone rather than a specification sheet full of features they will never use.',
      'Samsung and Xiaomi take different approaches. Samsung tends to offer longer software support and a cleaner update path on its Galaxy A-series, while Redmi and Xiaomi usually pack more memory and a brighter display into the same budget. Neither is automatically better; the right answer depends on whether you value longevity or raw value.',
      'All units are MDMS registered and come with an official brand warranty. If you are moving from an older phone, the shop can transfer contacts, photos and messaging history before you leave, which is often the part people worry about most.'
    ],
    howToChoose: [
      {
        title: 'Match RAM to how you use the phone',
        text: '6GB is fine for calls, social media and a few apps. 8GB or more helps if you switch between games, navigation and many browser tabs.'
      },
      {
        title: 'Look at the display type',
        text: 'AMOLED panels give deeper blacks and better outdoor visibility than basic LCDs. If you read a lot on the phone, it is worth the difference.'
      },
      {
        title: 'Check the update promise',
        text: 'Ask how many major Android versions and security patches the model will receive. A longer support window keeps the phone useful for longer.'
      }
    ],
    related: [
      {
        href: '/mobile-repair/android-repair',
        label: 'Android repair in Itahari',
        description: 'Parts and diagnostics for Samsung, Xiaomi, Realme and other Android brands.'
      },
      {
        href: '/blog/choose-smartphone-everyday-use-nepal',
        label: 'Choose a phone for everyday use',
        description: 'A practical guide to the features that actually matter.'
      },
      {
        href: '/mobile-phones/iphone',
        label: 'Compare iPhone models',
        description: 'See the Apple range if you prefer iOS and longer resale value.'
      }
    ],
    faqs: [
      {
        question: 'Are the Android phones MDMS registered?',
        answer: 'Yes. Each handset is checked on the NTA MDMS portal before sale, so it will keep working on Nepali mobile networks.'
      },
      {
        question: 'Do you install a screen protector?',
        answer: 'Screen protector fitting is available at the counter for most models. Ask when you buy so the correct size is used.'
      },
      {
        question: 'Can you move my data from the old phone?',
        answer: 'Yes, for most Android and iPhone models the shop can transfer contacts, photos and basic app data during the purchase.'
      }
    ]
  },
  '/gadgets-accessories/chargers-cables': {
    intro: [
      'A charger and cable are only as good as the standard they support. A 65W adapter will not charge a laptop quickly through a thin cable that lacks an E-Marker chip, and a phone that expects Samsung Super Fast Charging may fall back to a slower rate on a generic PD charger. The accessories here are selected so the adapter, cable and device can actually negotiate the speed printed on the box.',
      'GaN adapters run cooler and smaller than older silicon designs, which makes them practical for a bag or a shared desk. Braided cables with reinforced joints last longer around daily plugging, especially if the cable is regularly bent against a bedside table or carried loose in a pocket.',
      'If you are unsure what your device supports, bring the phone or laptop to the counter. The shop can check the charging standard and match an adapter and cable that will not overheat or charge at a crawl.'
    ],
    howToChoose: [
      {
        title: 'Check the wattage your device accepts',
        text: 'A 65W charger is useful for USB-C laptops, but a phone may only draw 20W or 25W. Buying above the device limit is safe, just not faster.'
      },
      {
        title: 'Do not ignore the cable rating',
        text: 'High-wattage charging needs a cable rated for the same current. A 100W E-Marker cable avoids the bottleneck.'
      },
      {
        title: 'Prefer recognised protection',
        text: 'Look for over-voltage, over-current and temperature protection, especially if the charger stays plugged in overnight.'
      }
    ],
    related: [
      {
        href: '/blog/usbc-cable-types-fast-charging-compatibility',
        label: 'USB-C cable types explained',
        description: 'Why two identical-looking cables can charge at very different speeds.'
      },
      {
        href: '/blog/how-to-select-right-charging-adapter',
        label: 'Choose the right charging adapter',
        description: 'Match the adapter to your phone or laptop standard.'
      },
      {
        href: '/gadgets-accessories',
        label: 'All gadgets and accessories',
        description: 'Browse earbuds, speakers, smartwatches and charging gear.'
      }
    ],
    faqs: [
      {
        question: 'Can a 65W charger damage my phone?',
        answer: 'No. USB Power Delivery negotiates the voltage and current the phone requests, so a higher-rated charger only supplies what the device accepts.'
      },
      {
        question: 'Why does my phone charge slowly with a new cable?',
        answer: 'The cable may lack the data or current rating needed for fast charging, or the port may have lint or wear. Try a known-good cable first.'
      },
      {
        question: 'Do these chargers work with iPhone?',
        answer: 'Yes, the USB-C PD models charge iPhones at their supported fast-charge rate when paired with a USB-C to Lightning or USB-C cable.'
      }
    ]
  },
  '/gadgets-accessories/earbuds-headphones': {
    intro: [
      'Earbuds are personal in a way that specifications cannot fully capture. Fit changes bass response, microphone position changes call quality, and the shape of your ear decides whether a model stays comfortable after an hour. That is why the shop lets you test a pair before buying rather than choosing from a chart alone.',
      'Active noise cancellation helps on buses, motorbikes and crowded rooms, but it works best on steady low-frequency sound. It will not remove a nearby conversation completely. Environmental noise cancellation is a different feature: it cleans up your voice for the person on the other end of a call.',
      'Battery figures usually combine the earbuds and the charging case. If you listen for long stretches, check the single-charge number as well as the total, and consider whether USB-C charging fits the cables you already carry.'
    ],
    howToChoose: [
      {
        title: 'Test the fit before the features',
        text: 'A secure seal improves bass and noise isolation. If the buds feel loose or painful, a different tip or model matters more than extra specifications.'
      },
      {
        title: 'Separate ANC from call clarity',
        text: 'ANC is for what you hear; ENC is for what the other person hears. Choose based on whether you mainly listen or take calls.'
      },
      {
        title: 'Check the single-charge battery',
        text: 'Total playtime with the case can be misleading. Look at how long the buds last before they need a top-up.'
      }
    ],
    related: [
      {
        href: '/blog/how-to-choose-earbuds-everyday-use',
        label: 'How to choose earbuds',
        description: 'Fit, battery, microphones and noise control explained.'
      },
      {
        href: '/blog/wired-vs-wireless-earphones-considerations',
        label: 'Wired vs wireless earphones',
        description: 'When a cable still makes more sense than Bluetooth.'
      },
      {
        href: '/gadgets-accessories/bluetooth-speakers',
        label: 'Bluetooth speakers',
        description: 'Portable sound for rooms, travel and outdoor use.'
      }
    ],
    faqs: [
      {
        question: 'Can I try earbuds before buying?',
        answer: 'Yes. Ask at the counter and the shop will let you test fit, sound and call quality with a clean ear tip.'
      },
      {
        question: 'Do ANC earbuds work while riding a bike?',
        answer: 'ANC can reduce engine and wind noise, but you should still be able to hear traffic. Use a mode that lets ambient sound through when riding.'
      },
      {
        question: 'What does IPX5 mean?',
        answer: 'It means the earbuds resist splashes and sweat, but they are not designed for swimming or full submersion.'
      }
    ]
  },
  '/gadgets-accessories/smartwatches': {
    intro: [
      'A calling smartwatch is useful when your phone is in a bag, on a desk or across the room. The feature only works well if the Bluetooth connection is stable and the speaker is loud enough to hear in a busy street, so it is worth testing a call at the counter rather than assuming every model performs the same.',
      'Health tracking is best treated as a trend tool, not a medical device. Heart rate, SpO2 and sleep figures can help you notice changes over time, but they should not replace advice from a health professional. Accuracy also depends on wearing the watch snugly and keeping the sensor clean.',
      'Display and battery involve a trade-off. An always-on AMOLED screen looks better and shows information at a glance, while a dimmer or intermittent display stretches the days between charges. Think about which you will actually notice more.'
    ],
    howToChoose: [
      {
        title: 'Confirm phone compatibility',
        text: 'Most watches support Android and iPhone, but some calling and notification features differ by platform. Check before buying.'
      },
      {
        title: 'Try a call at the counter',
        text: 'Test the speaker and microphone in the shop. A watch that sounds fine in a quiet room can be hard to hear outdoors.'
      },
      {
        title: 'Decide between always-on and battery',
        text: 'Always-on displays are convenient but drain faster. If charging daily annoys you, a longer-life model may suit you better.'
      }
    ],
    related: [
      {
        href: '/gadgets-accessories/earbuds-headphones',
        label: 'Earbuds and headphones',
        description: 'Pair a watch with audio gear for calls and music.'
      },
      {
        href: '/mobile-repair/battery-replacement',
        label: 'Battery replacement',
        description: 'If your phone battery no longer lasts a full day.'
      },
      {
        href: '/gadgets-accessories',
        label: 'All gadgets and accessories',
        description: 'Browse the full accessory range.'
      }
    ],
    faqs: [
      {
        question: 'Can a smartwatch make calls without the phone nearby?',
        answer: 'Bluetooth calling models need the paired phone within range. They do not have their own SIM or cellular connection.'
      },
      {
        question: 'Is the watch waterproof?',
        answer: 'Models here are rated IP68 for dust and water resistance, which covers splashes and hand washing but not swimming or hot showers.'
      },
      {
        question: 'Does it work with iPhone?',
        answer: 'Yes, most models pair with iOS for notifications, calls and health tracking, though some app features may be limited compared with Android.'
      }
    ]
  },
  '/gadgets-accessories/bluetooth-speakers': {
    intro: [
      'A portable speaker has to survive real use: a room, a rooftop, a picnic or a shop counter. Water resistance, battery life and how the speaker handles bass at higher volumes matter more than the wattage number alone. A 16W speaker with a good cabinet can sound fuller than a larger rating in a thin plastic shell.',
      'IPX7 means the speaker can survive accidental submersion, which is useful around rain and splashes. It does not mean you should leave it in water. Battery life is usually quoted at moderate volume; turning the speaker up reduces the hours you actually get.',
      'If you need sound for a larger space, two speakers with true wireless stereo pairing can be linked for wider separation. For a single room or personal listening, a compact cylinder is easier to carry and store.'
    ],
    howToChoose: [
      {
        title: 'Match size to the space',
        text: 'A small speaker fills a bedroom or balcony. A larger room or outdoor gathering needs more output and a more efficient cabinet.'
      },
      {
        title: 'Check the water rating',
        text: 'IPX7 handles rain and splashes. If the speaker will sit in a bathroom or near a pool, that protection is worth having.'
      },
      {
        title: 'Think about inputs',
        text: 'Bluetooth is convenient, but an AUX or microSD slot helps when you want to play from a non-Bluetooth source.'
      }
    ],
    related: [
      {
        href: '/blog/how-to-choose-bluetooth-speaker-nepal',
        label: 'How to choose a Bluetooth speaker',
        description: 'What to compare beyond the wattage figure.'
      },
      {
        href: '/gadgets-accessories/earbuds-headphones',
        label: 'Earbuds and headphones',
        description: 'Personal audio for calls, commuting and study.'
      },
      {
        href: '/gadgets-accessories',
        label: 'All gadgets and accessories',
        description: 'Browse the full accessory range.'
      }
    ],
    faqs: [
      {
        question: 'Can I use the speaker in the rain?',
        answer: 'An IPX7 speaker can handle rain and splashes, but dry it afterwards and avoid charging it while the port is wet.'
      },
      {
        question: 'How long does the battery really last?',
        answer: 'The quoted 20 hours is at moderate volume. Expect fewer hours at high volume or with heavy bass.'
      },
      {
        question: 'Can two speakers be paired together?',
        answer: 'Yes, supported models can pair in true wireless stereo mode for wider sound. Ask the shop to demonstrate the pairing.'
      }
    ]
  },
  '/smart-home/smart-bulbs': {
    intro: [
      'A smart bulb is the simplest way to try home automation because it needs no wiring changes. It screws into an existing B22 or E27 holder and connects directly to a 2.4GHz Wi-Fi network. That means no separate hub, no electrician and no new switch on the wall.',
      'The useful features are less about colour and more about routine. A schedule that turns the light on before you wake up, or off after you leave, is what people actually keep using. Colour and music modes are fun, but they are not the reason to buy.',
      'One limitation is the wall switch. If someone turns it off physically, the bulb loses power and cannot be controlled from the app. In a shared home it helps to agree that the switch stays on and control happens through the phone or voice assistant.'
    ],
    howToChoose: [
      {
        title: 'Check the bulb base',
        text: 'Nepali homes use both B22 pin and E27 screw holders. Check the socket before buying so you do not need an adapter.'
      },
      {
        title: 'Confirm 2.4GHz Wi-Fi',
        text: 'Most smart bulbs do not connect to 5GHz-only networks. Make sure your router broadcasts a 2.4GHz band during setup.'
      },
      {
        title: 'Decide whether you need colour',
        text: 'Tuneable white covers most daily use. Colour is worth paying for if you want accent lighting or a specific room mood.'
      }
    ],
    related: [
      {
        href: '/blog/smart-bulbs-vs-regular-led-bulbs',
        label: 'Smart bulbs vs regular LEDs',
        description: 'When automation is worth the extra cost.'
      },
      {
        href: '/smart-home/smart-plugs-switches',
        label: 'Smart plugs and switches',
        description: 'Automate heaters, pumps and other appliances.'
      },
      {
        href: '/blog/smart-home-guide-beginners-nepal',
        label: 'Smart home guide for beginners',
        description: 'A practical first setup for a Nepali home.'
      }
    ],
    faqs: [
      {
        question: 'Do I need a hub for the bulb?',
        answer: 'No. The bulb connects directly to 2.4GHz Wi-Fi and is controlled through the Smart Life or Tuya app.'
      },
      {
        question: 'Can I still use the normal wall switch?',
        answer: 'Yes, but turning the switch off cuts power to the bulb, so app and voice control stop working until it is switched back on.'
      },
      {
        question: 'Will it work during an internet outage?',
        answer: 'Local schedules stored on the bulb may still run, but remote app control needs an active internet connection.'
      }
    ]
  },
  '/smart-home/smart-plugs-switches': {
    intro: [
      'Smart plugs are most useful with appliances that are easy to forget: geysers, water pumps, room heaters and chargers. A schedule or countdown timer can switch them off automatically, which is safer than relying on memory and can reduce wasted electricity.',
      'The current rating is the part people get wrong. A 10A plug is fine for a phone charger or a lamp, but a geyser or heater can draw 2000 to 3000 watts and needs a 16A plug with a fire-retardant housing. Overloading a 10A plug is a real fire risk, not a minor inconvenience.',
      'Energy monitoring is a useful bonus. It shows how much an appliance actually consumes, which helps you decide whether a schedule or a replacement appliance would save more. The figures are a guide, not a utility meter.'
    ],
    howToChoose: [
      {
        title: 'Match the plug to the load',
        text: 'Use 16A for geysers, heaters, pumps and ACs. Keep 10A plugs for lights, chargers and small electronics.'
      },
      {
        title: 'Check the socket type',
        text: 'Confirm the plug fits the socket in your home. Adapters add resistance and should be avoided on high-draw appliances.'
      },
      {
        title: 'Plan the automation',
        text: 'A countdown is enough for a geyser. Recurring schedules suit pumps and heaters used at the same time each day.'
      }
    ],
    related: [
      {
        href: '/blog/what-to-check-before-buying-smart-plug',
        label: 'What to check before buying a smart plug',
        description: 'Load, socket type and safety ratings explained.'
      },
      {
        href: '/blog/how-smart-devices-reduce-electricity-bills-nepal',
        label: 'Can smart devices reduce bills?',
        description: 'Where scheduling helps and where it does not.'
      },
      {
        href: '/smart-home/smart-bulbs',
        label: 'Smart bulbs',
        description: 'Add app-controlled lighting without rewiring.'
      }
    ],
    faqs: [
      {
        question: 'Can I use a 16A smart plug with a 10A socket?',
        answer: 'The plug should match the socket and wiring rating. If the socket is only rated for 10A, do not run a high-draw appliance through it.'
      },
      {
        question: 'Does the plug remember schedules after a power cut?',
        answer: 'Most models store schedules on the device and resume them after power returns, though the clock may need to resync with the app.'
      },
      {
        question: 'Is it safe for a water pump?',
        answer: 'A 16A plug can handle many domestic pumps, but check the pump motor rating and use a properly earthed socket.'
      }
    ]
  },
  '/smart-home/smart-security': {
    intro: [
      'A pan-tilt Wi-Fi camera covers more of a room than a fixed camera, which is why it suits a shop counter, a living room or a courtyard entrance. The motor moves the lens horizontally and vertically, and the app lets you set preset positions to jump between them.',
      'Human motion detection is the feature that makes alerts usable. Without it, moving curtains, insects or headlights can trigger constant notifications. With it, the camera tries to alert you only when a person-shaped object enters the frame.',
      'Recording locally to a microSD card avoids a monthly subscription and keeps footage in your own hands. The trade-off is that a thief can remove the card or the camera, so for critical coverage it is worth placing the camera out of easy reach and backing up important clips.'
    ],
    howToChoose: [
      {
        title: 'Map the area you need to cover',
        text: 'A 360-degree pan-tilt camera suits a wide room. A narrow corridor may only need a fixed camera at the entrance.'
      },
      {
        title: 'Check night vision and audio',
        text: 'Infrared helps in darkness, while two-way audio lets you speak to visitors or family. Test both in the shop if possible.'
      },
      {
        title: 'Decide on storage',
        text: 'Local microSD recording has no monthly fee. Cloud storage is convenient but adds an ongoing cost and depends on your internet.'
      }
    ],
    related: [
      {
        href: '/blog/smart-cameras-features-compare-before-buying',
        label: 'Smart camera features compared',
        description: 'Resolution, storage, night vision and privacy.'
      },
      {
        href: '/smart-home/smart-plugs-switches',
        label: 'Smart plugs and switches',
        description: 'Automate lighting and appliances around the camera.'
      },
      {
        href: '/blog/smart-home-guide-beginners-nepal',
        label: 'Smart home guide for beginners',
        description: 'Plan a first setup without overspending.'
      }
    ],
    faqs: [
      {
        question: 'Is a monthly subscription required?',
        answer: 'No. The camera records to a microSD card up to 256GB, and live viewing and playback work through the app without a subscription.'
      },
      {
        question: 'Does it work without internet?',
        answer: 'Local recording may continue, but remote viewing and alerts need an active internet connection.'
      },
      {
        question: 'Can I talk through the camera?',
        answer: 'Yes, the built-in microphone and speaker support two-way audio from the app.'
      }
    ]
  }
};
