export interface WinterRepairService {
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
}

/**
 * Seasonal heating repair enquiries. Nepal's winter brings geysers, room
 * heaters and small heating appliances back into daily use, so these are kept
 * separate from phone and gadget repairs for both readers and search engines.
 */
export const winterRepairServices: WinterRepairService[] = [
  {
    id: 'winter-geyser',
    slug: 'geyser-repair',
    title: 'Geyser Repair in Itahari, Morang & Sunsari',
    h1: 'Geyser repair in Itahari, Morang and Sunsari',
    seoTitle: 'Geyser Repair Itahari Nepal | Winter Service',
    seoDescription: 'Geyser not heating, leaking or tripping? Himal Electronics assesses electric water heaters in Sundarharaincha, Morang near Itahari. Ask on WhatsApp first.',
    shortDescription: 'Electric geyser and water heater enquiries: no hot water, slow heating, leaks, tripping and faulty thermostats.',
    fullDescription: `When winter arrives in Morang and Sunsari, a geyser that worked last season often fails on the first cold morning. We take repair enquiries for electric storage water heaters at our workshop in Sundarharaincha-4, on the highway near Itahari. Message the brand, capacity and symptom before you travel so we can tell you whether we can assess it.

The faults we are most often asked about are water that never gets hot, a unit that takes far too long to heat, water that is too hot or too cold, leaking from the tank or pipe joints, a breaker that trips, and a heater that makes noise. Some are thermostat or element faults; others are limescale, a worn seal or a supply problem.

We check the power supply, thermostat, heating element, earthing and leaks before quoting anything. If a part is not available locally, we say so before ordering. Paid work starts only after you approve the estimate.`,
    estimatedPriceRange: 'रू 800 to 6,000 (estimate only)',
    turnaroundTime: 'Often same day for simple faults; 1–3 days if a part is ordered',
    commonSymptoms: [
      'Water stays cold or takes much longer than usual to heat',
      'Water is too hot, too cold or temperature keeps changing',
      'Water leaking from the tank, pipe or valve area',
      'Breaker trips or the geyser cuts out during use',
      'Rusty water, rumbling noise or a burnt smell'
    ],
    diagnosticProcess: [
      'Check the socket, cable, breaker and earthing before opening the unit',
      'Inspect the thermostat and heating element for continuity and signs of limescale',
      'Look for leaks, corroded joints and a damaged anode or seal',
      'Explain the fault, part cost and labour, then wait for your approval',
      'Test heating and check for leaks again before handover'
    ],
    warrantyDetails: 'Depends on the part replaced and the fault found. The terms are written on the handover slip.',
    supportedModels: ['Electric storage geysers', 'Instant water heaters', 'Wall-mounted water heaters', 'Popular Nepal-market brands'],
    faqs: [
      {
        question: 'My geyser has power but the water stays cold. Can you check it?',
        answer: 'Yes. Send the brand, capacity and a photo of the label on WhatsApp. We check the thermostat, element and supply before quoting a repair.'
      },
      {
        question: 'Is it safe to keep using a geyser that leaks?',
        answer: 'No. Switch it off and stop using it until the leak is inspected. Water near electrical parts is a safety risk.'
      },
      {
        question: 'Do you repair geysers outside Itahari?',
        answer: 'We take enquiries from Morang, Sunsari, Dharan and Biratnagar. Confirm availability and pickup or courier options before travelling.'
      }
    ],
    image: '/images/geyser-repair-himal.webp',
    gallery: [
      { src: '/images/geyser-repair-service.webp', alt: 'Technician working on an open electric geyser', caption: 'Illustrative example of geyser internal inspection and repair work.' },
      { src: '/images/geyser-repair-himal.webp', alt: 'Electric water heater being repaired at a service bench', caption: 'A wall-mounted electric water heater during inspection.' }
    ]
  },
  {
    id: 'winter-room-heater',
    slug: 'room-heater-repair',
    title: 'Room Heater Repair in Itahari, Morang & Sunsari',
    h1: 'Room heater repair in Itahari, Morang and Sunsari',
    seoTitle: 'Room Heater Repair Itahari Nepal | Winter Service',
    seoDescription: 'Room heater not heating, smelling burnt or switching off? Himal Electronics checks heaters and blowers in Sundarharaincha, Morang near Itahari.',
    shortDescription: 'Fan heaters, rod heaters and blower heaters: no heat, weak heat, burning smell, fan faults and switch problems.',
    fullDescription: `Room heaters come out of storage every winter in eastern Nepal, and faults often appear on the first use. We take enquiries for fan heaters, quartz rod heaters, blower heaters and similar small room heaters at our Sundarharaincha workshop near Itahari.

Common reports include a heater that switches on but blows cold air, weak or uneven heat, a burning smell, a fan that will not turn, a switch or knob that feels loose, and a unit that trips the breaker. Dust, a failed heating element, a stuck thermostat and damaged wiring are typical causes.

Bring the model and a short note of what happens, or message us on WhatsApp first. We check the element, fan, thermostat and cord safely before giving a price, and we do not start paid work without your approval.`,
    estimatedPriceRange: 'रू 500 to 3,500 (estimate only)',
    turnaroundTime: 'Often same day for cleaning and simple part faults',
    commonSymptoms: [
      'Switches on but blows cold air or gives very little heat',
      'Burning smell, smoke or a discoloured guard',
      'Fan does not spin or makes a grinding noise',
      'Thermostat cuts power too early or never cuts out',
      'Loose switch, damaged cord or a plug that gets hot'
    ],
    diagnosticProcess: [
      'Check the cord, plug, switch and household socket first',
      'Inspect the heating element, reflector and thermostat for damage',
      'Clean dust carefully and test the fan and airflow',
      'Quote the repair only after the fault is identified',
      'Run a short heat test and explain safe use before handover'
    ],
    warrantyDetails: 'Depends on the part replaced. Written details are provided on the handover slip.',
    supportedModels: ['Fan heaters', 'Quartz and rod heaters', 'Blower heaters', 'Small portable room heaters'],
    faqs: [
      {
        question: 'My heater smells burnt. Should I keep using it?',
        answer: 'No. Switch it off and unplug it. A burning smell can mean dust burning off or an overheating element, and both need inspection.'
      },
      {
        question: 'Can you repair a heater bought in India or online?',
        answer: 'Send the model, voltage rating and a photo before you travel. We will tell you whether the part and voltage are suitable for use in Nepal.'
      },
      {
        question: 'Do you clean heaters before winter?',
        answer: 'Yes, we take enquiries for safe dust cleaning and function checks. We confirm the model and condition first.'
      }
    ],
    image: '/images/heater-repair-service.webp',
    gallery: [
      { src: '/images/heater-repair-service.webp', alt: 'Portable room heater with reflector and grille', caption: 'Illustrative image of a common portable room heater.' },
      { src: '/images/room-heater-repair.webp', alt: 'Compact quartz room heater', caption: 'Compact heaters are checked for element, fan and thermostat faults.' }
    ]
  },
  {
    id: 'winter-other-heating',
    slug: 'other-heating-appliance-repair',
    title: 'Other Heating Appliance Repair in Itahari',
    h1: 'Other heating appliance repair in Itahari and Morang',
    seoTitle: 'Heating Appliance Repair Itahari Nepal | Winter',
    seoDescription: 'Immersion rods, electric kettles, heating pads and other heating appliances checked in Sundarharaincha, Morang near Itahari. Ask Himal before you visit.',
    shortDescription: 'Immersion rods, kettles, heating pads and other small heating appliances: power, element, thermostat and cord faults.',
    fullDescription: `Not every winter heating problem is a geyser or a room heater. Customers around Itahari and Morang also ask us about immersion rods, electric kettles, heating pads, small convection heaters and other plug-in heating appliances.

Typical faults are a appliance that does not heat, a loose or damaged cord, a thermostat that cuts out too soon, a burnt element, water that never boils, or a plug that becomes hot. Because these appliances carry both heat and mains power, we check the cord, earthing and element before testing anything else.

Message us the appliance type, brand and fault on WhatsApp. We will tell you whether it can be assessed safely at the workshop, explain the likely approach and confirm the price before any paid work starts.`,
    estimatedPriceRange: 'रू 500 to 5,000 (estimate only)',
    turnaroundTime: 'Same day for many small appliances; parts may take 1–3 days',
    commonSymptoms: [
      'Appliance does not heat at all or heats unevenly',
      'Plug, cord or switch becomes unusually hot',
      'Thermostat cuts out too early or does not cut out',
      'Water does not boil or takes far too long',
      'Burning smell, sparks or visible damage to the element'
    ],
    diagnosticProcess: [
      'Inspect the cord, plug, switch and earthing before powering the appliance',
      'Test the element and thermostat with the correct meter range',
      'Check for scale, moisture ingress and damaged insulation',
      'Explain whether repair is sensible or replacement is safer',
      'Test the repaired function briefly before handover'
    ],
    warrantyDetails: 'Depends on the part replaced and the appliance condition. Stated on the handover slip.',
    supportedModels: ['Immersion rods', 'Electric kettles', 'Heating pads', 'Small convection heaters', 'Other plug-in heating appliances'],
    faqs: [
      {
        question: 'Is it worth repairing a small heating appliance?',
        answer: 'It depends on the fault and the price of a replacement. We check it first and tell you honestly when replacement is the safer or cheaper choice.'
      },
      {
        question: 'Do you handle 220V appliances bought abroad?',
        answer: 'Send the voltage rating and a photo first. We only assess appliances suitable for safe use on Nepal mains power.'
      },
      {
        question: 'Can I bring the appliance without an appointment?',
        answer: 'Please message first. Confirming the model and fault saves a trip and lets us tell you whether the part is available.'
      }
    ],
    image: '/images/room-heater-repair.webp',
    gallery: [
      { src: '/images/room-heater-repair.webp', alt: 'Small electric heating appliance', caption: 'Illustrative image of a small portable heating appliance.' },
      { src: '/images/geyser-repair-service.webp', alt: 'Technician repairing a heating appliance', caption: 'Heating appliances are checked for cord, element and thermostat faults.' }
    ]
  },
  {
    id: 'winter-blower-fan-heater',
    slug: 'blower-fan-heater-repair',
    title: 'Blower and Fan Heater Repair in Itahari',
    h1: 'Blower and fan heater repair in Itahari and Morang',
    seoTitle: 'Blower & Fan Heater Repair Itahari | Winter',
    seoDescription: 'Blower heater blowing cold air, not starting or tripping? Himal Electronics checks fan heaters in Sundarharaincha near Itahari. WhatsApp the model first.',
    shortDescription: 'Fan heaters and blowers: element, motor, switch and thermostat faults.',
    fullDescription: `Blower and fan heaters are among the most used winter appliances around Itahari and Morang. They fail in a few predictable ways: the fan runs but the air stays cold, the motor hums and will not spin, the heater trips the supply, or it smells of burning dust.

We check the cord and plug first, then the element, fan motor, switch and thermostat. Message the brand, model and fault on WhatsApp. We tell you whether it can be assessed safely, what the likely fix is, and confirm the price before paid work starts.

A blower heater has two jobs: it heats an element, and a fan pushes the warm air into the room. When only one of the two works, the cause is usually different. A fan that runs with cold air points to the element, the thermostat or a thermal cut-out that has tripped. A heater that glows but does not blow points to the motor, a seized bearing or dust packed around the fan. Dust is the most common cause in eastern Nepal, because heaters sit unused for months and collect it before the first cold nights.

Between uses you can reduce faults by unplugging the heater, letting it cool, and keeping the air inlet and outlet free of dust and fluff. Do not cover a running heater, do not dry clothes on it, and do not use a damaged cord or an overloaded extension board. If a heater smells strongly of burning, smokes, sparks or trips the supply every time, stop using it and message us instead of trying again.`,
    estimatedPriceRange: 'Quoted after a check, before any paid work',
    turnaroundTime: 'Confirmed on WhatsApp once we know the fault and parts',
    commonSymptoms: [
      'Fan runs but air stays cold',
      'Motor hums, rattles or will not spin',
      'Heater trips the switch or fuse',
      'Burning or dusty smell when switched on',
      'Heater switches off after a few minutes'
    ],
    diagnosticProcess: [
      'Inspect the cord, plug and earthing before powering on',
      'Test the element and thermostat with a meter',
      'Check the fan motor, bearings and dust build-up',
      'Explain whether repair or replacement is safer',
      'Run the repaired heater briefly before handover'
    ],
    warrantyDetails: 'Depends on the part replaced and the appliance condition. Stated on the handover slip.',
    supportedModels: ['Blower heaters', 'Fan heaters', 'Ceramic fan heaters', 'Oil-filled and convection heaters'],
    faqs: [
      {
        question: 'Is a burning smell normal when I first switch on in winter?',
        answer: 'A little dust burning off is common after months in storage. A strong or lasting smell, smoke or sparks is not. Switch it off, unplug it and message us.'
      },
      {
        question: 'Can you repair imported heaters?',
        answer: 'Send the voltage rating and a photo first. We only assess appliances suitable for safe use on Nepal mains power.'
      },
      {
        question: 'Why does my blower heater blow cold air?',
        answer: 'The element may have failed, a thermostat or thermal cut-out may have tripped, or a switch may not be passing power to the heating coil. The fan can keep running while the heat is off, so we test the element and thermostat with a meter.'
      },
      {
        question: 'Is it worth repairing a cheap blower heater?',
        answer: 'Sometimes a new switch or a cleaned fan is a small job, and sometimes the cost is close to a new heater. We tell you honestly after the check, and we do not start paid work until you agree.'
      },
      {
        question: 'How can I keep a blower heater working through winter?',
        answer: 'Clean the dust from the inlet and outlet before the first use, keep it on a hard, flat surface, do not cover it, and plug it into a socket that can carry the load rather than a long overloaded extension.'
      }
    ],
    image: '/images/heater-repair-service.webp'
  },
  {
    id: 'winter-inverter-ups',
    slug: 'inverter-ups-battery-repair',
    title: 'Inverter and UPS Battery Checks in Itahari',
    h1: 'Inverter and UPS battery checks in Itahari and Morang',
    seoTitle: 'Inverter & UPS Battery Check Itahari | Winter',
    seoDescription: 'Inverter or UPS giving short backup? Himal Electronics does basic checks and battery testing in Sundarharaincha near Itahari, Morang. Ask on WhatsApp first.',
    shortDescription: 'Basic checks and battery testing for inverters and UPS units. We do not repair inverter circuit boards.',
    fullDescription: `Winter evenings are when power backup matters most, and cold weather is hard on backup batteries. We do basic checks and battery testing on home inverters and UPS units: input supply, plug and fuse, battery voltage and backup time under load.

We are not inverter specialists. If the fault is inside the inverter board or needs larger work, we tell you honestly that it needs a specialist instead of guessing. Message the brand, model and fault on WhatsApp and we will say what we can check before you travel.`,
    estimatedPriceRange: 'Basic check quoted before any paid work',
    turnaroundTime: 'Confirmed on WhatsApp once we know the fault',
    commonSymptoms: [
      'Backup lasts only a few minutes',
      'Unit does not seem to charge the battery',
      'Constant beeping or fault light',
      'Does not switch over when power goes'
    ],
    diagnosticProcess: [
      'Check the input supply, plug and fuse',
      'Measure battery voltage and backup time under load',
      'Explain whether the battery looks weak or the unit needs a specialist',
      'Leave larger faults to a specialist rather than attempt them'
    ],
    warrantyDetails: 'Basic checks carry no repair warranty. Any part we replace is covered as stated on the handover slip.',
    supportedModels: ['Home UPS units', 'Small inverters', 'Backup batteries (testing)'],
    faqs: [
      {
        question: 'Do you repair inverter circuit boards?',
        answer: 'No. We do basic checks and battery testing. Larger faults need an inverter specialist.'
      },
      {
        question: 'Is it the battery or the inverter?',
        answer: 'A weak battery is a common cause of short backup. We test the battery under load first and tell you what we find.'
      }
    ],
    image: '/images/multimeter-power-board-testing.webp'
  }
];

export function getWinterRepairBySlug(slug: string): WinterRepairService | undefined {
  return winterRepairServices.find(service => service.slug === slug);
}
