export interface ServiceLocation {
  id: string;
  slug: string;
  name: string;
  district: string;
  isPrimary: boolean;
  distanceFromHub: string;
  travelTime: string;
  heroTitle: string;
  seoTitle?: string;
  seoDescription?: string;
  description: string;
  localLandmarks: string[];
  servicesOffered: string[];
  deliveryCoverage: string;
  localFaqs: { question: string; answer: string }[];
}

export const serviceLocations: ServiceLocation[] = [
  {
    id: "loc-itahari",
    slug: "itahari",
    name: "Itahari",
    district: "Sunsari",
    isPrimary: true,
    distanceFromHub: "10 minutes from Itahari Chowk",
    travelTime: "Same day delivery",
    heroTitle: "Repairs and electronics for Itahari",
    seoTitle: "Phone Repair in Itahari | Screen & Battery",
    seoDescription: "Phone and electronics repair 10 minutes from Itahari Chowk. Screen and battery work in 45–90 minutes, MDMS phones, price agreed first.",
    description:
      "We are ten minutes east of Itahari Chowk on the highway. People come from the college area and the wards around the main junction for screen and battery work, phones, and small smart home devices.",
    localLandmarks: [
      "Itahari Main Chowk",
      "Bagar Chowk",
      "Itahari International College area",
      "Gorkha Department Store area"
    ],
    servicesOffered: [
      "Screen and battery replacement, usually 45 to 90 minutes",
      "Charging port and water damage work",
      "Phones with VAT bill and MDMS registration",
      "Pickup and delivery across the Itahari wards"
    ],
    deliveryCoverage:
      "Same day delivery across Itahari wards 1 to 20. Call before 1:00 PM and it goes out the same afternoon.",
    localFaqs: [
      {
        question: "Where exactly is the shop?",
        answer:
          "Sundarharaincha-4, Morang, on the main highway about ten minutes east of Itahari Chowk. There is parking in front."
      },
      {
        question: "Can a screen be replaced the same day?",
        answer:
          "Yes for common Samsung, Redmi and iPhone models. Most take 45 to 90 minutes if the part is in stock."
      }
    ]
  },
  {
    id: "loc-sundarharaincha",
    slug: "sundarharaincha-morang",
    name: "Sundarharaincha",
    district: "Morang",
    isPrimary: true,
    distanceFromHub: "Ward 4, on the highway",
    travelTime: "Walk in",
    heroTitle: "The shop in Sundarharaincha-4",
    seoTitle: "Electronics Shop in Sundarharaincha, Morang",
    seoDescription: "Visit our electronics shop and repair workshop in Sundarharaincha-4, Morang. Phones, batteries, gadgets and smart home devices, with highway parking nearby.",
    description:
      "This is the actual storefront and workshop. Opened in 2022, it has the repair bench at the back and the product shelves at the front. Walk in during shop hours.",
    localLandmarks: [
      "Sundarharaincha-4 commercial area",
      "Gothgaon and Purbanchal University road",
      "Salakpur and Biratchowk"
    ],
    servicesOffered: [
      "Bench diagnostics and board-level repair",
      "Chargers, cables, earbuds and power banks",
      "Smart plug and bulb demos at the counter",
      "Repairs explained by the person doing the work"
    ],
    deliveryCoverage:
      "Free delivery within Sundarharaincha-4 and the neighbouring wards. Orders over रू 2,000 are free.",
    localFaqs: [
      {
        question: "What are your Saturday opening hours?",
        answer:
          "The workshop is open Saturday from 8:00 AM to 7:00 PM NPT. Call ahead if you need to confirm parts availability before travelling."
      }
    ]
  },
  {
    id: "loc-dharan",
    slug: "dharan",
    name: "Dharan",
    district: "Sunsari",
    isPrimary: false,
    distanceFromHub: "18 km north of Itahari",
    travelTime: "Next day delivery",
    heroTitle: "Repairs and delivery for Dharan",
    seoTitle: "Mobile Repair Dharan: Screen, Battery, Charging Port",
    seoDescription: "Dharan mobile repair for screens, batteries and charging ports from Himal Electronics, Itahari area. WhatsApp the model for a price first, then visit or courier it.",
    description:
      "Dharan is up the Koshi Highway from Itahari. We deliver there next day, and you can send a phone in for board work through the local transport counter if you do not want to drive down.",
    localLandmarks: ["Bhanu Chowk", "BPKIHS campus", "Purwanchal Campus", "Chhatachowk and Putali Line"],
    servicesOffered: [
      "Courier intake for screen and board repairs",
      "Power banks for students and hospital staff",
      "Wi-Fi cameras for homes and small clinics",
      "Delivery to Bhanu Chowk and the residential wards"
    ],
    deliveryCoverage: "Next day parcel delivery to all Dharan wards. Orders before 1:00 PM go out the same afternoon.",
    localFaqs: [
      {
        question: "How do I send a phone from Dharan?",
        answer:
          "Message the shop on WhatsApp. You can drive down, about 25 minutes, or send it through a local transport counter and we will confirm when it arrives."
      }
    ]
  },
  {
    id: "loc-biratnagar",
    slug: "biratnagar",
    name: "Biratnagar",
    district: "Morang",
    isPrimary: false,
    distanceFromHub: "22 km south of Itahari",
    travelTime: "4 to 6 hours",
    heroTitle: "Repairs and electronics for Biratnagar",
    seoTitle: "Mobile Repair Biratnagar: Screen, Battery, Charging",
    seoDescription: "Mobile repair for Biratnagar customers: screen, battery, charging port and water damage from Himal Electronics, Itahari area. Price on WhatsApp first, or courier it.",
    description:
      "Biratnagar is the commercial centre of Koshi. We deliver there twice a day and take in iPhone and flagship Android work that smaller counters send on to us.",
    localLandmarks: ["Traffic Chowk", "Hospital Chowk", "Tinkuna and Rani", "Airport Road"],
    servicesOffered: [
      "16A smart plugs for pumps and heavy appliances",
      "Bulk cables and accessories for offices",
      "iPhone and flagship display and battery work",
      "Courier runs along the Biratnagar to Itahari highway"
    ],
    deliveryCoverage: "Morning and afternoon courier runs into Biratnagar. Confirmed before 1:00 PM means delivery the same day.",
    localFaqs: [
      {
        question: "Do you deliver to Biratnagar?",
        answer:
          "Yes. Orders confirmed before 1:00 PM reach Biratnagar within 4 to 6 hours, or first thing the next morning."
      }
    ]
  },
  {
    id: "loc-inaruwa",
    slug: "inaruwa",
    name: "Inaruwa",
    district: "Sunsari",
    isPrimary: false,
    distanceFromHub: "South-east of Itahari in Sunsari",
    travelTime: "Courier or visit, confirmed on WhatsApp",
    heroTitle: "Phone and electronics repair for Inaruwa",
    seoTitle: "Mobile Repair in Inaruwa: Screen, Battery, Laptop",
    seoDescription: "Mobile, laptop and gadget repair for Inaruwa customers from Himal Electronics, Itahari area. Message the model and fault, get a price first, then visit or courier it.",
    description:
      "Inaruwa is a busy market town in Sunsari. Customers from Inaruwa visit our Sundarharaincha workshop on the Itahari corridor, or message the fault first and send the device by transport or courier once the estimate is agreed.",
    localLandmarks: ["Inaruwa Bazaar", "Inaruwa Chowk", "Mahendra Highway junction", "Local school and college areas"],
    servicesOffered: [
      "Phone screen, battery and charging port repair",
      "Laptop and TV fault assessment",
      "Speaker, power bank and small gadget repair",
      "Estimate on WhatsApp before you travel"
    ],
    deliveryCoverage: "Courier or transport pickup arranged after we confirm the estimate on WhatsApp.",
    localFaqs: [
      {
        question: "Can I send a phone from Inaruwa without visiting?",
        answer:
          "Yes for most repairs. Message the model and fault on WhatsApp, agree the price, then send it by a trusted transport. We confirm arrival and keep you updated."
      }
    ]
  },
  {
    id: "loc-duhabi",
    slug: "duhabi",
    name: "Duhabi",
    district: "Sunsari",
    isPrimary: false,
    distanceFromHub: "Between Itahari and Biratnagar",
    travelTime: "Short drive to our workshop",
    heroTitle: "Repairs and electronics for Duhabi",
    seoTitle: "Phone & TV Repair in Duhabi | Price First",
    seoDescription: "Phone, TV and gadget repair for Duhabi and Duhabi-Bhaluwa. Price agreed first, WhatsApp updates, and courier options from our Sundarharaincha workshop.",
    description:
      "Duhabi sits along the highway between Itahari and Biratnagar, so many customers pass our workshop on their way. Message first, we confirm the likely cause and the price, then you visit or send the device.",
    localLandmarks: ["Duhabi Bazaar", "Mahendra Highway", "Industrial area near Duhabi", "Duhabi-Bhaluwa"],
    servicesOffered: [
      "Screen and battery work, usually the same day for common models",
      "Charging port and water damage repair",
      "Home and shop electronics checks",
      "WhatsApp estimate before visiting"
    ],
    deliveryCoverage: "Delivery or pickup arranged by message for Duhabi addresses.",
    localFaqs: [
      {
        question: "Is the workshop easy to reach from Duhabi?",
        answer:
          "Yes. We are in Sundarharaincha on the highway corridor. Message first so we can confirm the part is in stock before you come."
      }
    ]
  },
  {
    id: "loc-urlabari",
    slug: "urlabari",
    name: "Urlabari",
    district: "Morang",
    isPrimary: false,
    distanceFromHub: "North-east of Biratnagar in Morang",
    travelTime: "Courier or visit",
    heroTitle: "Phone and electronics repair for Urlabari",
    seoTitle: "Phone & Electronics Repair in Urlabari",
    seoDescription: "Electronics and phone repair for Urlabari customers. Estimate on WhatsApp first, then visit Sundarharaincha or send the device by courier.",
    description:
      "Urlabari is a growing town in Morang. Customers message us the model and fault, we reply with a price range, and the device can be brought in or sent by transport.",
    localLandmarks: ["Urlabari Chowk", "Urlabari Bazaar", "Highway junction", "Local campus area"],
    servicesOffered: [
      "Phone screen and battery replacement",
      "Laptop checks and cleaning",
      "TV, speaker and heater faults",
      "Remote estimate by photo or video"
    ],
    deliveryCoverage: "Courier arranged after estimate confirmation.",
    localFaqs: [
      {
        question: "Do you serve Urlabari?",
        answer:
          "Yes. We assess faults by WhatsApp first and tell you honestly whether a visit or a courier is better."
      }
    ]
  },
  {
    id: "loc-damak",
    slug: "damak",
    name: "Damak",
    district: "Jhapa",
    isPrimary: false,
    distanceFromHub: "East of Itahari in Jhapa",
    travelTime: "Courier recommended",
    heroTitle: "Phone and electronics repair for Damak",
    seoTitle: "Mobile Repair Damak: Screen, Battery, Courier",
    seoDescription: "Mobile and gadget repair for Damak customers: screen, battery and charging faults from Himal Electronics, Itahari area. Estimate on WhatsApp, then courier it to us.",
    description:
      "Damak is further east in Jhapa, so most customers use WhatsApp for the estimate and send the device by transport or courier. We keep you updated at each step.",
    localLandmarks: ["Damak Bazaar", "Damak Chowk", "Campus area", "East-west highway"],
    servicesOffered: [
      "Courier intake for screens, batteries and board repair",
      "Laptop and TV faults assessed by photo or video first",
      "Power banks and small gadgets",
      "Return courier after the repair"
    ],
    deliveryCoverage: "Courier return arranged after repair, confirmed by message.",
    localFaqs: [
      {
        question: "How do I send a phone from Damak?",
        answer:
          "Message the model and fault, agree the estimate, pack the phone safely and send it through a transport you trust. See our guide on sending a phone for repair by courier."
      }
    ]
  },
  {
    id: "loc-birtamod",
    slug: "birtamod",
    name: "Birtamod",
    district: "Jhapa",
    isPrimary: false,
    distanceFromHub: "Further east in Jhapa",
    travelTime: "Courier recommended",
    heroTitle: "Phone and electronics repair for Birtamod",
    seoTitle: "Mobile Repair Birtamod: Screen, Battery, Courier",
    seoDescription: "Mobile and electronics repair for Birtamod and Jhapa from Himal Electronics, Itahari area. Estimate on WhatsApp, courier to our workshop, updates until it is back.",
    description:
      "Birtamod and the wider Jhapa area can reach us by WhatsApp and courier. We confirm the price first and explain the repair before any work starts.",
    localLandmarks: ["Birtamod Chowk", "Birtamod Bazaar", "Charali and Surunga direction", "East-west highway"],
    servicesOffered: [
      "Remote estimate for phones, laptops and gadgets",
      "Courier intake and return",
      "Battery, screen and charging repairs",
      "Honest advice when repair is not worth it"
    ],
    deliveryCoverage: "Courier intake and return arranged by message.",
    localFaqs: [
      {
        question: "Is repair by courier worth it from Birtamod?",
        answer:
          "For screens, batteries and many faults, yes. We tell you up front if a repair costs more than the device is worth."
      }
    ]
  },
  {
    id: "loc-kathmandu",
    slug: "kathmandu",
    name: "Kathmandu",
    district: "Kathmandu",
    isPrimary: false,
    distanceFromHub: "Far west of our Sundarharaincha workshop",
    travelTime: "Courier only, agreed on WhatsApp first",
    heroTitle: "Phone and electronics repair by courier for Kathmandu",
    seoTitle: "Phone Repair by Courier from Kathmandu",
    seoDescription: "Kathmandu customers can send a phone or gadget to our Sundarharaincha workshop near Itahari. Get an estimate on WhatsApp first, then agree courier and price.",
    description:
      "We do not have a branch in Kathmandu. Our workshop is in Sundarharaincha-4, Morang, so repairs from Kathmandu are by courier only. Message the model and fault first, agree the estimate, then send the device once we confirm it can be assessed this way.",
    localLandmarks: ["Kathmandu valley","Lalitpur and Bhaktapur","Kageshwori-Manohara and Madhyapur Thimi","Chandragiri and Kirtipur"],
    servicesOffered: [
      "Estimate by photo or short video before you send anything",
      "Phone screen, battery and charging port repair by courier",
      "Console, laptop and speaker faults assessed on request",
      "Return courier arranged after the repair is tested"
    ],
    deliveryCoverage:
      "Courier options, who pays transport and the return route are agreed on WhatsApp before you send. Product courier to other districts is confirmed before dispatch.",
    localFaqs: [
      {
            "question": "Do you have a shop in Kathmandu?",
            "answer": "No. Our only workshop is in Sundarharaincha-4, Morang, near Itahari. Kathmandu customers use WhatsApp for the estimate and send the device by courier if the repair suits it."
      },
      {
            "question": "Is it worth sending a phone from Kathmandu to Itahari?",
            "answer": "It depends on the repair. Compare our price range on the repair price page with a local quote, including courier both ways. We tell you honestly if it is not worth the trip."
      }
    ]
  },
  {
    id: "loc-janakpur",
    slug: "janakpur",
    name: "Janakpur",
    district: "Dhanusha",
    isPrimary: false,
    distanceFromHub: "West of Itahari along the east-west highway",
    travelTime: "Courier only, agreed on WhatsApp first",
    heroTitle: "Phone and electronics repair by courier for Janakpur",
    seoTitle: "Phone Repair by Courier from Janakpur",
    seoDescription: "Janakpur customers can send a phone or gadget to our Sundarharaincha workshop near Itahari. Estimate on WhatsApp first, then courier and price agreed in advance.",
    description:
      "We do not have a branch in Janakpur. Repairs from Janakpur and Dhanusha are by courier to our workshop in Sundarharaincha-4, Morang. Message the model and fault first, and we tell you whether a courier repair makes sense.",
    localLandmarks: ["Janakpurdham","Janaki Mandir area","Dhanusha district bazaars","East-west highway"],
    servicesOffered: [
      "Estimate by photo or short video before you send anything",
      "Phone screen, battery and charging port repair by courier",
      "Power banks, speakers and other small gadgets assessed on request",
      "Return courier arranged after the repair is tested"
    ],
    deliveryCoverage:
      "Courier options, who pays transport and the return route are agreed on WhatsApp before you send. Product courier to other districts is confirmed before dispatch.",
    localFaqs: [
      {
            "question": "Do you have a shop in Janakpur?",
            "answer": "No. Our only workshop is in Sundarharaincha-4, Morang, near Itahari. Janakpur customers use WhatsApp for the estimate and send the device by courier if the repair suits it."
      },
      {
            "question": "Can I send a phone from Janakpur without visiting?",
            "answer": "Yes for most repairs, once the estimate and the courier arrangement are agreed. Do not send a device before contacting us. Water damage should be handled quickly, so tell us if the phone got wet."
      }
    ]
  }
];

export function getLocationBySlug(slug: string): ServiceLocation | undefined {
  return serviceLocations.find(l => l.slug === slug);
}
