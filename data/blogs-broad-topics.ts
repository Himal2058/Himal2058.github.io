import type { BlogPost } from './blogs';

/**
 * Broader "pillar" guides that sit above the single-fault posts. Each one links
 * to the landing page that can act on it, and to sibling guides.
 */
const common = {
  intent: 'Informational',
  isPillar: true,
  publishedDate: '2026-12-09'
};

export const broadTopicPosts: BlogPost[] = [
  {
    ...common,
    id: 'broad-topic-1',
    title: 'Original vs Aftermarket Phone Screens: What You Pay For',
    h1: 'Original vs aftermarket phone screens in Nepal',
    slug: 'original-vs-aftermarket-phone-screen-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'original vs aftermarket phone screen Nepal',
    secondaryQueries: ['OLED vs LCD replacement screen', 'phone screen replacement price Itahari', 'which screen to choose for repair'],
    targetAudience: 'Phone owners in Itahari, Biratnagar and Dharan choosing between screen replacement options.',
    problemSolved: 'Explains the difference between original, good aftermarket and basic replacement screens so you can choose with the price in front of you.',
    parentClusterUrl: '/mobile-repair/screen-replacement',
    relatedClusterSlugs: ['screen-replacement'],
    outline: ['Three kinds of screen', 'What you notice day to day', 'Why prices differ', 'When original is worth it', 'Questions to ask the shop'],
    readTime: '6 min read',
    seoTitle: 'Original vs Aftermarket Phone Screen in Nepal',
    seoDescription: 'Original, good aftermarket or basic: what each phone screen replacement gives you in colour, touch, battery use and warranty, and how to choose in Nepal.',
    image: '/images/phone-screen-suction-cup-replacement.webp',
    excerpt: 'A screen replacement can cost a little or a lot. This is what the difference actually buys you.',
    content: `When a screen cracks, the first question is price. The second should be which screen. Here is how the choices differ.

## Three kinds of screen

- **Original or service-pack screens** match the display the phone was built with.
- **Good aftermarket screens** are built by third parties to a decent standard and are the best value for many phones.
- **Basic copies** are the cheapest and show the compromises most clearly.

## What you notice day to day

Brightness, colour, touch response and battery use are the visible differences. On AMOLED phones the gap between grades is easy to see in dark scenes and at low brightness. On LCD phones, a good aftermarket screen is often hard to tell from the original.

## Why prices differ

Price follows the panel type, the model and how new the phone is. Flagship phones with curved AMOLED panels cost the most. Our [screen replacement page](/mobile-repair/screen-replacement) shows typical ranges, and the [repair price guide](/repair-price) shows more models.

## When original is worth it

Choose original if the phone is new, if you care about colour accuracy, or if it is a flagship you plan to keep for years. For an older phone you will use for another year or two, a good aftermarket screen is often the sensible choice.

## Questions to ask the shop

- Which grade of screen is this?
- What is covered by the warranty and for how long?
- Will fingerprint and face unlock still work after the replacement?

If you are in Biratnagar, Dharan or Inaruwa, message the model first. See our guide on [choosing a repair shop](/blog/choose-phone-repair-shop-itahari-biratnagar-dharan) for what else to ask.`,
    faqs: [
      { question: 'Does an aftermarket screen damage the phone?', answer: 'A well-made one does not. Poor quality screens can drain more battery or respond badly to touch.' },
      { question: 'Will a replacement screen keep my fingerprint sensor?', answer: 'It depends on the model. We tell you before the repair if a function may be affected.' },
      { question: 'Is a cracked screen only cosmetic?', answer: 'Not always. Cracks let dust and moisture in and can spread. Repair it before it fails completely.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-2',
    title: 'How Long Does a Phone Repair Take? Realistic Times in Nepal',
    h1: 'How long does a phone repair take?',
    slug: 'how-long-does-phone-repair-take-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'how long does phone repair take',
    secondaryQueries: ['same day phone repair Itahari', 'phone repair time Nepal', 'screen replacement time'],
    targetAudience: 'Customers planning around a repair in Itahari, Biratnagar or Dharan.',
    problemSolved: 'Gives typical repair times by fault, and explains what makes a repair take longer.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: ['screen-replacement', 'battery-replacement'],
    outline: ['Quick repairs', 'Repairs that take a day or more', 'What causes delays', 'How to speed things up'],
    readTime: '5 min read',
    seoTitle: 'How Long Does a Phone Repair Take in Nepal?',
    seoDescription: 'Typical phone repair times for screens, batteries, charging ports, water damage and board faults, and what to do to get your phone back sooner.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'Some repairs finish while you wait. Others need a day or more. Here is what decides it.',
    content: `Repair time depends on the fault, the model and whether the part is in stock.

## Quick repairs

Screen and battery replacements for common models often take 45 to 90 minutes if the part is in stock. Charging port cleaning or replacement is similar. See [screen replacement](/mobile-repair/screen-replacement) and [battery replacement](/mobile-repair/battery-replacement) for details.

## Repairs that take a day or more

Water damage needs cleaning and full drying, so expect at least a day. Board-level faults take longer because each fault has to be traced before it is fixed. Less common phone models may need a part ordered in. Our [water damage page](/mobile-repair/water-damage) explains the process.

## What causes delays

- A part that is not in stock
- A second fault found after opening the phone
- Waiting for your approval of a changed estimate

We always message you before extra work starts.

## How to speed things up

Message the brand, model and fault first so we can check stock. Bring the phone early in the day. Back up your data beforehand. Customers outside Itahari can follow our guide to [sending a phone by courier](/blog/send-phone-for-repair-courier-biratnagar-dharan-damak).`,
    faqs: [
      { question: 'Can my phone be repaired the same day?', answer: 'Often yes for screens, batteries and charging ports on common models if the part is in stock.' },
      { question: 'Why is water damage slower?', answer: 'The board must be cleaned and dried completely, then tested, which takes longer than a part swap.' },
      { question: 'Will you tell me if the repair takes longer?', answer: 'Yes. We message you with the reason and a new time before continuing.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-3',
    title: 'Earbuds Working on One Side Only? Causes and Fixes',
    h1: 'Earbuds working on one side only: what to try',
    slug: 'earbuds-one-side-not-working-fix-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'earbuds one side not working',
    secondaryQueries: ['one earbud not charging', 'wireless earbuds repair Nepal', 'earbuds case not charging', 'earphone repair Itahari'],
    targetAudience: 'Earbud and earphone owners in eastern Nepal.',
    problemSolved: 'Separates dirt, pairing and charging problems from battery or driver faults.',
    parentClusterUrl: '/gadget-repair/speaker-repair',
    relatedClusterSlugs: ['speaker-repair'],
    outline: ['Clean the contacts', 'Reset and re-pair', 'Check the case', 'Battery and driver faults', 'When to repair'],
    readTime: '5 min read',
    seoTitle: 'Earbuds Working on One Side Only? Fixes and Repair',
    seoDescription: 'Wireless earbud working on one side? Clean the contacts, reset and re-pair, check the case, and learn when a battery or driver repair is needed in Itahari.',
    image: '/images/jbl-speaker-repair.webp',
    excerpt: 'Most one-sided earbuds come down to dirty contacts or a pairing glitch. Try these before paying for repair.',
    content: `An earbud that goes quiet on one side is a common complaint. Start with the free fixes.

## Clean the contacts

Wipe the charging contacts on the earbud and inside the case with a dry cotton bud. Wax, sweat and dust stop charging more often than you would expect.

## Reset and re-pair

Delete the earbuds from your phone's Bluetooth list, put both in the case, and follow the maker's reset steps. Pair them again from scratch.

## Check the case

If one earbud never shows a charging light, try it in the case alone. If the case is the problem, charging will fail for both over time.

## Battery and driver faults

If one earbud dies in minutes, the tiny battery is worn. If it connects but is silent or crackly, the driver may be damaged by water or sweat. These parts are small and delicate, so they are best handled at the bench.

## When to repair

Cheap earbuds are often not worth repairing. Branded or expensive ones sometimes are. Send a photo and the model through our [speaker and audio repair](/gadget-repair/speaker-repair) page and we will say honestly whether it is worth it. For buying advice, read [how to choose earbuds](/blog/how-to-choose-earbuds-everyday-use).`,
    faqs: [
      { question: 'Can a single earbud be replaced?', answer: 'Sometimes, depending on the brand. Lost or single replacement units are not always available.' },
      { question: 'Is sweat damage repairable?', answer: 'Cleaning can help early on. Corroded drivers or batteries usually need replacement.' },
      { question: 'Do you repair Bluetooth speakers too?', answer: 'Yes. See our speaker and audio repair page.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-4',
    title: 'Controller Stick Drift: Why It Happens and How It Is Fixed',
    h1: 'Controller stick drift: causes and repair',
    slug: 'game-controller-stick-drift-repair-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'controller stick drift fix Nepal',
    secondaryQueries: ['Xbox controller drift repair', 'PS4 controller drift', 'game controller repair Itahari', 'joystick repair'],
    targetAudience: 'Xbox and PlayStation owners in eastern Nepal.',
    problemSolved: 'Explains what causes drift and whether cleaning, recalibration or a new stick module is the right fix.',
    parentClusterUrl: '/gadget-repair/xbox-repair',
    relatedClusterSlugs: ['xbox-repair', 'playstation-repair'],
    outline: ['What drift is', 'Try recalibrating first', 'Dust and wear', 'Replacing the stick module', 'Console faults vs controller faults'],
    readTime: '5 min read',
    seoTitle: 'Controller Stick Drift: Causes and Repair in Nepal',
    seoDescription: 'Game controller drifting on its own? Recalibrate, clean the stick, and learn when a stick module replacement fixes Xbox or PlayStation drift in Itahari.',
    image: '/images/xbox-controller-repair.webp',
    excerpt: 'Drift is wear in the stick module. It is often fixable without buying a new controller.',
    content: `When the camera creeps or the character walks by itself, your controller has stick drift.

## What drift is

Each stick sits on a small sensor that wears with use. As it wears, the controller reads a push that is not there.

## Try recalibrating first

Restart the controller, update its firmware and check the console's calibration menu. This helps only mild drift.

## Dust and wear

Dust and grime around the stick can mimic drift. A careful clean sometimes helps, but a worn sensor needs replacing.

## Replacing the stick module

A technician opens the controller, replaces the faulty stick module and tests it on a calibration screen. This is usually cheaper than a new controller. Read more on our [Xbox repair](/gadget-repair/xbox-repair) and [PlayStation repair](/gadget-repair/playstation-repair) pages.

## Console faults vs controller faults

If several controllers drift, or the console shows no picture, the fault may be the console. See our guide on [PS4 or PS5 with no display](/blog/ps4-ps5-no-display-hdmi-repair-nepal).`,
    faqs: [
      { question: 'Is a drifting controller worth repairing?', answer: 'Usually yes if the rest of the controller is in good shape. We quote first.' },
      { question: 'Does drift get worse?', answer: 'Yes, as the sensor wears further.' },
      { question: 'Which controllers do you fix?', answer: 'Xbox and PlayStation controllers are the most common. Message us the model.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-5',
    title: 'Smartwatch Not Charging or Dying Fast? Battery and Charger Checks',
    h1: 'Smartwatch not charging or dying fast',
    slug: 'smartwatch-not-charging-battery-repair-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'smartwatch not charging fix',
    secondaryQueries: ['smartwatch battery replacement Nepal', 'watch charger not working', 'fitness band repair Itahari'],
    targetAudience: 'Smartwatch and band owners in eastern Nepal.',
    problemSolved: 'Separates charger and contact problems from a worn battery.',
    parentClusterUrl: '/gadget-repair/almost-anything-electronic-repair',
    relatedClusterSlugs: ['almost-anything-electronic-repair'],
    outline: ['Clean charger and contacts', 'Try another charger', 'Battery wear', 'Water and swelling', 'When to bring it in'],
    readTime: '4 min read',
    seoTitle: 'Smartwatch Not Charging? Fixes and Battery Repair',
    seoDescription: 'Smartwatch will not charge or loses power fast? Check the charger and contacts, then learn when a battery replacement is needed near Itahari.',
    image: '/images/smartwatch-battery-repair.webp',
    excerpt: 'Most watches that will not charge need a clean contact or a new charger, not a new watch.',
    content: `A smartwatch that will not charge usually has a simple cause.

## Clean charger and contacts

Wipe the back of the watch and the charger pins with a dry cloth. Sweat and lotion leave a film that blocks charging.

## Try another charger

Charging cradles wear out. If a second charger works, you have found the fault. Use the right charger for your model.

## Battery wear

A watch that lasts a few hours after a full charge has a worn battery. Replacement is often possible. Read about our [electronic device repair](/gadget-repair/almost-anything-electronic-repair) and send the model first.

## Water and swelling

A watch that was wet, or a case that lifts at the edges, needs to be opened right away. Do not charge it. See our guide to [swollen batteries](/blog/swollen-phone-battery-warning-signs-nepal).

## When to bring it in

If a new charger and clean contacts do not help, message us the model and a photo, and we will advise whether repair makes sense.`,
    faqs: [
      { question: 'Can a smartwatch battery be replaced?', answer: 'Often yes, depending on the model and whether it is sealed.' },
      { question: 'Why does my watch only charge sometimes?', answer: 'Worn charger pins or dirty contacts are the usual cause.' },
      { question: 'Is it worth repairing a cheap band?', answer: 'Usually not for very cheap ones. We tell you honestly.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-6',
    title: 'Arduino and Robotics Projects for Students: Getting Help in Nepal',
    h1: 'Arduino and robotics help for students',
    slug: 'arduino-robotics-school-project-help-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'arduino robotics project help Nepal',
    secondaryQueries: ['arduino starter kit Nepal', 'school science project electronics', 'robotics project Itahari', 'electronics learning kit'],
    targetAudience: 'Students, parents and teachers in Morang and Sunsari.',
    problemSolved: 'Shows how to choose a first project, what parts are needed and where to get help when it does not work.',
    parentClusterUrl: '/computer-robotics-services',
    relatedClusterSlugs: [],
    outline: ['Pick a small first project', 'Parts you need', 'Common mistakes', 'When the project does not work', 'Getting help'],
    readTime: '6 min read',
    seoTitle: 'Arduino and Robotics Project Help for Students Nepal',
    seoDescription: 'Starting an Arduino or robotics project? Choose a first project, list the parts, avoid common wiring mistakes and get help in Itahari and Morang.',
    image: '/images/arduino-learning-board.webp',
    excerpt: 'Start small, wire carefully and test each part. Most failed projects are wiring or power faults.',
    content: `Robotics projects teach more when the first one works.

## Pick a small first project

Blink an LED, read a temperature sensor or run a small motor. Each step builds the skill for the next.

## Parts you need

An Arduino board, a USB cable, a breadboard, jumper wires and the sensor or motor for the project. Motors need their own power supply and a driver, not the board's pins.

## Common mistakes

- Powering a motor from the board directly
- Loose jumper wires
- Wrong pin numbers in the code
- Forgetting a shared ground

## When the project does not work

Test one part at a time. Check power first, then wiring, then code. A multimeter helps.

## Getting help

We support students with project advice and parts checks through our [computer and robotics services](/computer-robotics-services). Send a photo of your wiring and the code, and we will help you find the fault. For laptop problems, see our guide on [slow or overheating laptops](/blog/laptop-slow-or-overheating-causes-fixes-nepal).`,
    faqs: [
      { question: 'What is a good first Arduino project?', answer: 'Blinking an LED, then reading a sensor. Both teach wiring and basic code.' },
      { question: 'Can you help with a school project?', answer: 'Yes. Message us what you are building and where it is stuck.' },
      { question: 'Do I need a lot of tools?', answer: 'A multimeter and a few jumper wires are enough to begin.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-7',
    title: 'Repair or Replace? When Fixing Electronics Is Not Worth It',
    h1: 'Repair or replace: when fixing is not worth it',
    slug: 'repair-or-replace-electronics-not-worth-it-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'repair or replace electronics Nepal',
    secondaryQueries: ['is it worth repairing old TV', 'repair cost vs new device', 'electronics repair advice Itahari'],
    targetAudience: 'Anyone deciding whether to fix an older phone, TV, speaker or laptop.',
    problemSolved: 'Gives simple rules for deciding between repairing and replacing a device.',
    parentClusterUrl: '/electronics-repair',
    relatedClusterSlugs: [],
    outline: ['The half-price rule', 'Age and parts', 'Safety faults', 'Data and sentimental value', 'How to get an honest answer'],
    readTime: '5 min read',
    seoTitle: 'Repair or Replace? When Electronics Repair Is Not Worth It',
    seoDescription: 'Simple rules for deciding whether to repair or replace an old phone, TV, laptop or speaker, and how to get an honest estimate in Itahari.',
    image: '/images/tv-power-board-repair.webp',
    excerpt: 'A repair is worth it when it costs well under half a comparable new device. Here are the other checks.',
    content: `Repairs are not always the right answer. These rules help you decide.

## The half-price rule

If the repair costs more than half of a comparable new device, replacing is usually better. If it costs a fraction of that, repair.

## Age and parts

Very old models may lack parts. A phone that no longer gets updates may be worth replacing even if the screen is fixed.

## Safety faults

Swollen batteries, burnt power boards and damaged mains wiring are safety issues. Fix them properly or retire the device.

## Data and sentimental value

If the device holds photos or work you cannot lose, repair or data recovery may be worth more than the device itself.

## How to get an honest answer

Send the model and a photo. We assess phones, TVs, laptops and speakers through our [electronics repair service](/electronics-repair), and we tell you if replacing is smarter. See typical costs in the [repair price guide](/repair-price), and read our guide on the [repair vs replace decision for smartphones](/blog/repair-vs-replace-smartphone-guide).`,
    faqs: [
      { question: 'Do you charge to check if it is worth repairing?', answer: 'The first bench check is free and nothing starts until you agree to the price.' },
      { question: 'What if repair is not worth it?', answer: 'We say so honestly and suggest what to do instead.' },
      { question: 'Can I recover data from a dead phone?', answer: 'Often yes. We tell you what is possible after checking it.' }
    ]
  },
  {
    ...common,
    id: 'broad-topic-8',
    title: 'Phone Camera Blurry, Black or Not Opening? Causes and Fixes',
    h1: 'Phone camera blurry, black or not opening',
    slug: 'phone-camera-blurry-black-not-opening-fix-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone camera not working fix',
    secondaryQueries: ['phone camera blurry after drop', 'camera black screen', 'camera lens replacement Nepal', 'phone camera repair Itahari'],
    targetAudience: 'Phone owners in Itahari, Biratnagar and Dharan with camera faults.',
    problemSolved: 'Separates app and software problems from a damaged lens or camera module.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: ['software-repair', 'android-repair', 'iphone-repair'],
    outline: ['Clean the lens', 'Restart and update', 'Software or hardware?', 'Drops, water and heat', 'What a camera repair involves'],
    readTime: '5 min read',
    seoTitle: 'Phone Camera Blurry or Not Opening? Fixes and Repair',
    seoDescription: 'Camera blurry, black or crashing? Clean the lens, restart, check for software issues, and learn when a camera module repair is needed in Itahari.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'Many camera problems are a dirty lens or a software glitch. Some need a new module.',
    content: `A camera that stops working is annoying but often fixable.

## Clean the lens

A greasy or scratched lens gives blurry photos. Wipe it with a soft clean cloth and look closely for cracks.

## Restart and update

Restart the phone, update the camera app and the system software, and clear the camera app cache on Android.

## Software or hardware?

If the camera works in one app but not another, it is software. If every app shows black or a rattling noise comes from the back, the module may be damaged. Our [software repair](/mobile-repair/software-repair) page covers system problems.

## Drops, water and heat

Falls can knock the stabiliser or lens out of place. Moisture fogs the lens. If the phone got wet, see [what to do when a phone falls in water](/blog/phone-fell-in-water-what-to-do-nepal).

## What a camera repair involves

We test the camera on the bench, replace the module or lens if needed and check focus and stabilisation. Read about our [Android](/mobile-repair/android-repair) and [iPhone](/mobile-repair/iphone-repair) repairs, or message the model first for an estimate.`,
    faqs: [
      { question: 'Can a cracked camera lens be replaced?', answer: 'Often yes. The glass cover can be replaced on many models without changing the whole camera.' },
      { question: 'Why is my camera black?', answer: 'It can be a software glitch, a loose cable or a failed module. We test to find out.' },
      { question: 'Will repair affect photo quality?', answer: 'A good module replacement restores normal quality. We test before returning the phone.' }
    ]
  }
];
