import type { BlogPost } from './blogs';

/**
 * Practical repair guides written for people in Itahari, Biratnagar, Dharan,
 * Damak, Inaruwa and the rest of eastern Nepal. No made-up statistics: advice
 * here is general workshop practice, and prices point to the repair price page.
 */
const common = {
  intent: 'Problem-Solving',
  isPillar: false,
  publishedDate: '2026-12-09'
};

export const localRepairPosts: BlogPost[] = [
  {
    ...common,
    id: 'local-topic-1',
    title: "Phone Won't Turn On? Causes and What to Try First",
    h1: "Phone won't turn on? What to try before a repair",
    slug: 'phone-wont-turn-on-causes-fixes-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone not turning on fix Nepal',
    secondaryQueries: ['mobile dead no charging light', 'phone black screen but vibrates', 'phone repair Itahari', 'phone repair Biratnagar'],
    targetAudience: 'Phone owners in Itahari, Biratnagar, Dharan and Morang whose phone looks completely dead.',
    problemSolved: 'Separates a flat battery, a frozen system and a screen fault from a board or battery problem that needs a technician.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: ['battery-replacement', 'charging-port-repair', 'software-repair'],
    outline: ['Charge it for 30 minutes first', 'Try a forced restart', 'Is it off or just black?', 'Check for water or a drop', 'When it needs the bench'],
    readTime: '6 min read',
    seoTitle: "Phone Won't Turn On? Fixes & When to Repair",
    seoDescription: 'Dead phone? Try a 30 minute charge, a forced restart and a screen check. Learn when a battery, board or water fault needs repair in Itahari or Biratnagar.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'A phone that will not start is not always dead. Work through these checks in order before paying for a repair.',
    content: `A phone that shows nothing when you press the power button feels like a disaster, but in many cases it is something simple. Work through these steps in order. Each one takes a few minutes.

## Charge it for 30 minutes first

A fully drained battery can take several minutes on the charger before the screen shows anything at all. Use the original cable and adapter, plug into a wall socket rather than a laptop, and leave the phone alone for 30 minutes. If a charging icon appears, the phone was simply flat. If you have to do this often, the battery is probably worn.

## Try a forced restart

Phones sometimes freeze in a state that looks like being off. Most Android phones restart if you hold the power button and volume down together for about 15 seconds. On iPhones, press volume up, volume down, then hold the side button until the logo appears. This costs nothing and fixes more "dead" phones than you would expect.

## Is it off, or is only the screen black?

Call the phone from another number. If it rings or vibrates, the phone is running and the display is the problem. Also look at the screen under a bright torch at an angle: a faint image means the backlight has failed, not the phone. In both cases, a display repair is likely, not a board repair.

## Check for water or a drop

If the phone was dropped, got wet or was left in a hot car, say so when you bring it in. Do not keep pressing the power button on a wet phone, and do not charge it. Water that is allowed to sit under the shields corrodes the board a little more every hour.

## When it needs the bench

If none of the above works, a technician will check three things in order: whether the phone draws current on a bench power supply, whether the battery holds voltage, and whether the board has a short. Many cases end with a [battery replacement](/mobile-repair/battery-replacement). Board faults are fixable too, but the estimate depends on which chip is damaged.

## How to ask for an estimate

Send the brand, model, what happened before it stopped and a photo to the shop on WhatsApp. We confirm the likely cause and the price before any work starts. Customers in Biratnagar, Dharan, Damak and across Morang and Sunsari can send the phone in by courier after we agree the details.`,
    faqs: [
      { question: 'Why did my phone die suddenly?', answer: 'The most common reasons are a worn battery, a frozen system, a failed charging port or liquid damage. A forced restart and a 30 minute charge rule out the easy ones first.' },
      { question: 'Can a dead phone be repaired without losing data?', answer: 'Often yes. A battery or charging port repair does not touch your data. Board repairs usually keep the storage intact too, but we cannot promise recovery until the phone has been checked.' },
      { question: 'Should I open the phone myself?', answer: 'No. Opening a phone without the right tools can tear display cables and break adhesive seals. Bring it in as it is.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-2',
    title: 'Phone Fell in Water? First Steps That Save the Board',
    h1: 'Phone fell in water: what to do in the first hour',
    slug: 'phone-fell-in-water-what-to-do-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone fell in water what to do',
    secondaryQueries: ['wet phone repair Nepal', 'water damage phone repair Itahari', 'does rice dry a wet phone', 'monsoon phone water damage'],
    targetAudience: 'People in eastern Nepal whose phone got wet from rain, a bucket, a toilet or a spilled drink.',
    problemSolved: 'Gives a clear order of actions in the first hour, and says which common tips make things worse.',
    parentClusterUrl: '/mobile-repair/water-damage',
    relatedClusterSlugs: ['water-damage'],
    outline: ['Power off at once', 'Do not charge it', 'Wipe, do not shake', 'Skip the rice', 'Get it cleaned quickly', 'What a cleaning involves'],
    readTime: '6 min read',
    seoTitle: 'Phone Fell in Water? What to Do First',
    seoDescription: 'Wet phone steps for the first hour: power off, do not charge, skip the rice, and get the board cleaned fast. Water damage repair near Itahari and Biratnagar.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'What you do in the first hour matters more than the repair that follows. Here is the order that protects the board.',
    content: `Water does the most harm when power is still flowing through a wet board. Speed and calm matter more than any trick.

## Power off at once

If the phone is still on, hold the power button and switch it off. If it is already off, leave it off. Current running through wet circuits makes parts short and corrode faster.

## Do not charge it

Do not plug in a charger, do not try to see "if it still works", and do not press buttons repeatedly. Charging a wet phone is the most common way a recoverable phone becomes a permanent failure.

## Wipe, do not shake

Take off the case, remove the SIM tray and dry the outside with a soft cloth. Do not shake the phone or use a hair dryer on hot, which can warp seals and push water further in.

## Skip the rice

Rice does not pull water out of sealed electronics and leaves starch dust in the ports. A technician can clean a wet board far better than any pantry fix. Put your effort into getting to the shop quickly instead.

## Get it cleaned quickly

Corrosion begins within hours, and clean water is far less harmful than salty, sugary or dirty water. Tell us what the phone got wet with, because tea, drinks, drain water and rain all behave differently on a board.

## What a cleaning involves

Our [water damage repair](/mobile-repair/water-damage) starts by disconnecting the battery, then we open the phone, inspect under a microscope, clean the board in an ultrasonic bath and dry it fully. Then we test charging, display, speakers, cameras and the battery. If a part is damaged, we show you which one and quote before replacing it. Water damage is never a guarantee of recovery, which is why speed matters.

If you are in Biratnagar, Dharan, Damak or elsewhere in the east, message us first. We can tell you how to pack it and whether it is worth sending by courier.`,
    faqs: [
      { question: 'Is a phone that works after getting wet safe?', answer: 'Not always. A phone can seem fine for days while corrosion spreads. If it got wet, have it opened and checked even if it still works.' },
      { question: 'Is water damage covered by warranty?', answer: 'Most warranties exclude liquid damage. Check your warranty terms, and ask us if you are unsure.' },
      { question: 'How long does a water damage repair take?', answer: 'Cleaning and testing usually takes a day or more because the board must dry fully. We confirm timing when we see the phone.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-3',
    title: 'How to Choose a Phone Repair Shop in Itahari, Biratnagar or Dharan',
    h1: 'How to choose a repair shop in eastern Nepal',
    slug: 'choose-phone-repair-shop-itahari-biratnagar-dharan',
    cluster: 'mobile-repair',
    primaryQuery: 'best phone repair shop Itahari Biratnagar Dharan',
    secondaryQueries: ['mobile repair shop near me Itahari', 'trusted phone repair Biratnagar', 'phone repair Dharan', 'repair shop checklist Nepal'],
    targetAudience: 'Customers comparing repair shops across Itahari, Biratnagar, Dharan, Damak and Inaruwa.',
    problemSolved: 'Gives a simple checklist for judging any repair shop before handing over a phone.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: ['screen-replacement', 'battery-replacement'],
    outline: ['Ask for the price before work starts', 'Ask what part is used', 'Ask about warranty in plain words', 'Look at the workbench', 'Protect your data', 'Red flags'],
    readTime: '6 min read',
    seoTitle: 'How to Choose a Phone Repair Shop in Eastern Nepal',
    seoDescription: 'A simple checklist for picking a phone repair shop in Itahari, Biratnagar or Dharan: price first, part quality, warranty, data safety and red flags.',
    image: '/images/shop-interior.webp',
    excerpt: 'Ask six questions before you hand over your phone, and you will avoid most repair regrets.',
    content: `Phone repair shops look similar from the outside. The difference shows in how they answer a few simple questions.

## Ask for the price before work starts

A good shop gives a price range after seeing the phone, and confirms the final figure before touching it. Be careful of a shop that says "we will see after opening".

## Ask what part is used

Screens and batteries come in different grades. Ask whether the part is original, a good aftermarket part or a basic copy, and what each costs. A shop that explains the difference is usually one that stands behind the work.

## Ask about warranty in plain words

Ask how long the warranty is, what it covers and what voids it. Cracks and liquid damage after repair are normally excluded. Get the terms on the bill or in a message.

## Look at the workbench

A tidy bench with a microscope, a multimeter and proper tools means board-level work is possible. A bench full of loose screws and open phones is a warning sign.

## Protect your data

Back up first if you can, and tell the shop if you cannot. Remove screen locks only if needed for testing, and change passwords after any repair that required unlocking.

## Red flags

- Refusing to give any price in advance
- Pressure to replace the whole phone when one part is faulty
- Cannot say what part will be used
- No bill or written confirmation
- Keeping the phone for days without updates

## Where Himal Electronics fits

We work from Sundarharaincha on the Itahari corridor (see all [areas we serve](/service-areas)). We give the price first, explain the options and keep you updated by WhatsApp. If you are in Biratnagar, Dharan, Damak or Inaruwa, you can message the model and fault and we will tell you whether a visit or a courier is better.`,
    faqs: [
      { question: 'Is the cheapest repair shop the best?', answer: 'Rarely. The cheapest quote often uses the lowest grade part. Compare the part, warranty and how clearly the shop explains the work, not only the price.' },
      { question: 'Should I get two quotes?', answer: 'Yes. Compare the part type, warranty and timing, not just the number.' },
      { question: 'Can I watch the repair?', answer: 'Ask. Many shops can show you the faulty part and explain the work before and after.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-4',
    title: 'Sending a Phone for Repair by Courier from Biratnagar, Dharan or Damak',
    h1: 'How to send a phone for repair by courier',
    slug: 'send-phone-for-repair-courier-biratnagar-dharan-damak',
    cluster: 'mobile-repair',
    primaryQuery: 'send phone for repair courier Nepal',
    secondaryQueries: ['phone repair by courier Biratnagar', 'send phone repair Dharan', 'phone repair Damak Inaruwa', 'remote repair estimate WhatsApp'],
    targetAudience: 'Customers outside Itahari who cannot visit the workshop easily.',
    problemSolved: 'Explains how to send a phone safely, what to agree first and what to do at each step.',
    parentClusterUrl: '/service-areas',
    relatedClusterSlugs: [],
    outline: ['Message the fault and model first', 'Agree the price range', 'Back up and prepare the phone', 'Pack it safely', 'Track and confirm arrival', 'Get it back'],
    readTime: '5 min read',
    seoTitle: 'Send a Phone for Repair by Courier | Biratnagar, Dharan',
    seoDescription: 'Step by step guide to sending a phone for repair by courier from Biratnagar, Dharan, Damak or Inaruwa: estimate first, pack safely, confirm and track.',
    image: '/images/shop-interior.webp',
    excerpt: 'You do not need to travel to Itahari for most repairs. Here is how to send a phone safely and what to agree first.',
    content: `Many repairs can be done without a trip to the workshop. Here is a safe way to do it from Biratnagar, Dharan, Damak, Inaruwa or anywhere in the east.

## Message the fault and model first

Send the brand, model, what is wrong and a photo or short video on WhatsApp. We reply with likely causes, a price range and whether the repair is suitable for courier.

## Agree the price range

Confirm the estimate and the timing in writing before sending anything. If the fault turns out to be different, we message you before doing extra work.

## Back up and prepare the phone

Back up photos and contacts if the phone still works. Sign out of cloud accounts only if asked. Remove the SIM card and memory card, and note any screen lock we need for testing.

## Pack it safely

Wrap the phone in bubble wrap or soft cloth, place it in a small box with padding, and do not send the charger or case unless asked. Write your name and number inside the box as well as outside.

## Track and confirm arrival

Use a trusted transport or courier counter, keep the receipt and send us the tracking or bus details. We confirm when the phone arrives and check it before starting.

## Get it back

When the repair is done, we send photos or a short video of the working phone, then arrange the return. See the pages for [Biratnagar](/service-areas/biratnagar), [Dharan](/service-areas/dharan), [Damak](/service-areas/damak) and [Inaruwa](/service-areas/inaruwa). Delivery can be arranged by courier or you can collect at the workshop if you are passing through the Itahari corridor.

Not every repair suits courier. Water damage is better handled quickly, and some faults need to be explained in person. Message us first and we will advise honestly.`,
    faqs: [
      { question: 'Is courier repair safe for my phone?', answer: 'It is safe when the phone is packed well and sent through a transport you trust. We confirm arrival and condition when it reaches us.' },
      { question: 'Do I pay before sending?', answer: 'We agree the estimate first. Payment terms are confirmed on WhatsApp before you send.' },
      { question: 'Which areas can send phones?', answer: 'Biratnagar, Dharan, Damak, Inaruwa, Urlabari, Duhabi and other parts of Morang, Sunsari and Jhapa can message us for options.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-5',
    title: 'Laptop Running Slow or Overheating? Causes and Fixes',
    h1: 'Laptop slow or overheating? What to check',
    slug: 'laptop-slow-or-overheating-causes-fixes-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'laptop overheating slow fix Nepal',
    secondaryQueries: ['laptop fan cleaning Itahari', 'laptop thermal paste Nepal', 'laptop repair Biratnagar', 'laptop service Sunsari'],
    targetAudience: 'Students and office users in eastern Nepal whose laptop is hot, loud or slow.',
    problemSolved: 'Explains the difference between software slowness, dust and fan problems, and a storage or battery fault.',
    parentClusterUrl: '/computer-robotics-services',
    relatedClusterSlugs: [],
    outline: ['Check what is using the CPU', 'Heat and dust', 'Fan noise', 'Storage and memory', 'Battery swelling warning', 'When a service helps'],
    readTime: '6 min read',
    seoTitle: 'Laptop Slow or Overheating? Causes and Fixes',
    seoDescription: 'Why laptops run hot or slow: dust, fans, thermal paste, storage and software. What to check at home and when to book a laptop service in Itahari.',
    image: '/images/laptop-motherboard-repair.webp',
    excerpt: 'Most hot, slow laptops need a clean-out and a check of the storage, not a new machine.',
    content: `A laptop that gets hot and slow is usually asking for maintenance, not replacement.

## Check what is using the CPU

Open Task Manager and sort by CPU and Memory. If one program is using most of it, close or remove it. Browser tabs and background updaters are common causes.

## Heat and dust

Laptops pull air through narrow vents. Over months, dust blocks the fan and heatsink. Signs are loud fan noise, hot keys and sudden shutdowns. Cleaning the fan and renewing the thermal paste often brings temperatures back to normal.

## Fan noise

A fan that grinds, rattles or never spins up needs attention. Do not keep using a laptop that overheats, because heat shortens the life of the processor and battery.

## Storage and memory

If the laptop still has a mechanical hard disk, moving to an SSD is the biggest speed upgrade for the cost. Adding memory helps if you run many programs at once. We check which one will help your model before you buy anything.

## Battery swelling warning

If the keyboard bulges, the trackpad lifts or the case no longer closes flat, stop charging and bring it in. A swollen battery is a safety risk.

## When a service helps

A service includes opening the laptop, cleaning the fan and vents, replacing thermal paste, testing storage and memory, and checking the battery. We explain what we find and quote before any parts are replaced. Bring it to the Sundarharaincha workshop or message us first from [Biratnagar](/service-areas/biratnagar), [Dharan](/service-areas/dharan) or [Damak](/service-areas/damak). See our [computer and laptop services](/computer-robotics-services).`,
    faqs: [
      { question: 'How often should a laptop be cleaned inside?', answer: 'Every year or two is a sensible habit, sooner in dusty areas or if you use it on a bed or sofa.' },
      { question: 'Is an SSD upgrade worth it?', answer: 'For a laptop with a mechanical hard drive, yes. It is usually the most noticeable speed improvement.' },
      { question: 'Can you repair a laptop that does not charge?', answer: 'Often yes. It can be the adapter, the charging socket, the battery or the board. We test each before quoting.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-6',
    title: 'TV Has Sound but No Picture? Backlight and Power Board Faults',
    h1: 'TV has sound but no picture: what it usually means',
    slug: 'tv-no-picture-backlight-fault-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'TV no picture but sound',
    secondaryQueries: ['TV backlight repair Nepal', 'LED TV dark screen', 'TV repair Itahari', 'TV repair Biratnagar'],
    targetAudience: 'TV owners in eastern Nepal with a dark screen or a TV that will not switch on.',
    problemSolved: 'Explains what a dim image, a standby light and clicking sounds point to, and what to check before booking a repair.',
    parentClusterUrl: '/electronics-repair',
    relatedClusterSlugs: [],
    outline: ['Shine a torch on the screen', 'Check the standby light', 'Power board or backlight', 'Do not open it yourself', 'What a TV repair involves'],
    readTime: '5 min read',
    seoTitle: 'TV Sound but No Picture? Backlight Fault Guide Nepal',
    seoDescription: 'LED TV with sound but a dark screen is often a backlight or power fault. Simple checks before you book a TV repair in Itahari or Biratnagar.',
    image: '/images/tv-power-board-repair.webp',
    excerpt: 'A dark screen with working sound usually points to the backlight, not the whole TV.',
    content: `A TV that plays sound but shows no picture is frightening, yet it is often a repairable fault.

## Shine a torch on the screen

In a dark room, hold a torch close to the screen. If you can see a faint picture, the panel is working and the backlight has failed. That is a common and fixable fault.

## Check the standby light

A red or blue standby light shows the TV has power. A light that blinks a pattern points to a protection fault. Note the pattern and tell us. A TV with no light at all may have a power supply problem.

## Power board or backlight

Two parts cause most faults: the power board, which feeds the TV, and the backlight strips, which light the screen. Surge damage after thunderstorms is a frequent cause, especially during the monsoon.

## Do not open it yourself

TVs hold stored charge and the panel is fragile. Opening it without experience risks injury and cracks the screen.

## What a TV repair involves

We test the power board and backlight (see [electronics repair](/electronics-repair)), tell you which part has failed, and quote before replacing anything. Bring a photo of the model label and the symptom when you message us. Larger TVs can sometimes be assessed by video before you decide.`,
    faqs: [
      { question: 'Is it worth repairing an old TV?', answer: 'Often yes if the panel is fine. A backlight or power board repair costs far less than a new TV. We tell you honestly if the panel is cracked.' },
      { question: 'Can thunderstorms damage a TV?', answer: 'Yes. Surges through the power line or antenna can damage the power board. Use a surge protector and unplug during storms.' },
      { question: 'Do you repair TVs of all brands?', answer: 'We assess most common brands. Message the model number first so we can say whether parts are available.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-7',
    title: 'Monsoon Care for Phones and Electronics in Eastern Nepal',
    h1: 'Protect your phone and electronics in the monsoon',
    slug: 'monsoon-electronics-care-eastern-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'monsoon electronics care Nepal',
    secondaryQueries: ['humidity damage phone Nepal', 'lightning surge protection TV Nepal', 'rain damaged phone', 'monsoon phone repair Itahari'],
    targetAudience: 'Households and shops in the humid Terai and eastern hills.',
    problemSolved: 'Practical steps to reduce humidity, rain and lightning damage to everyday electronics.',
    parentClusterUrl: '/electronics-repair',
    relatedClusterSlugs: [],
    outline: ['Humidity and phones', 'Rain and charging ports', 'Lightning and surges', 'Storing electronics', 'What to do after a soaking'],
    readTime: '5 min read',
    seoTitle: 'Monsoon Care for Phones and Electronics',
    seoDescription: 'Humidity, rain and lightning damage phones, TVs and chargers in eastern Nepal. Simple monsoon care steps and what to do after a soaking.',
    image: '/images/appliance-board-repair.webp',
    excerpt: 'The monsoon is the busiest repair season. A few habits prevent most of it.',
    content: `The Terai monsoon is hard on electronics. Humidity, rain and lightning cause a large share of the repairs we see.

## Humidity and phones

Moisture settles inside phones left in damp rooms, causing corrosion and unstable charging. Keep phones in dry places, and avoid leaving them in bathrooms or damp bags.

## Rain and charging ports

Wipe the phone and let the port dry before charging. A wet port can corrode the pins within days.

## Lightning and surges

Unplug TVs, routers and chargers during storms, or use a proper surge protector. A power surge can damage a power board in an instant.

## Storing electronics

Use silica gel packets in cupboards where you keep cameras, speakers and spare devices. Keep them off the floor in rooms that can flood.

## What to do after a soaking

Switch the device off, unplug it, dry the outside and bring it in quickly. Do not power it on to test it. If you are in Biratnagar, Dharan, Damak or Inaruwa, message us before travelling so we can advise.`,
    faqs: [
      { question: 'Do surge protectors really help?', answer: 'They reduce risk from small surges, but unplugging during a close lightning strike is the safest option.' },
      { question: 'Can humidity damage a phone that was never wet?', answer: 'Yes, slowly. Condensation can corrode connectors and board points over time.' },
      { question: 'Should I use a dehumidifier?', answer: 'In a closed room with lots of electronics, it can help. Silica gel works for cupboards.' }
    ]
  },
  {
    ...common,
    id: 'local-topic-8',
    title: 'Swollen Phone Battery: Warning Signs and What to Do',
    h1: 'Swollen phone battery: warning signs and safe steps',
    slug: 'swollen-phone-battery-warning-signs-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'swollen phone battery what to do',
    secondaryQueries: ['phone back cover lifting', 'battery replacement Itahari', 'bulging battery safety', 'phone battery replacement Biratnagar'],
    targetAudience: 'Phone, power bank and laptop owners noticing a bulging body or a lifting screen.',
    problemSolved: 'Explains the signs of a swollen battery and the safe way to handle it.',
    parentClusterUrl: '/mobile-repair/battery-replacement',
    relatedClusterSlugs: ['battery-replacement'],
    outline: ['Warning signs', 'Why batteries swell', 'What to do right now', 'What not to do', 'Replacement'],
    readTime: '5 min read',
    seoTitle: 'Swollen Phone Battery: Signs and Safe Steps',
    seoDescription: 'A bulging phone battery is a safety risk. Learn the warning signs, what to do straight away and when to replace the battery in Itahari or Biratnagar.',
    image: '/images/power-bank-usb-board.webp',
    excerpt: 'A phone, laptop or power bank that is bulging should not be charged. Here is what to do.',
    content: `A swollen lithium battery is a safety risk and should be dealt with quickly.

## Warning signs

- The back cover lifts or will not sit flat
- The screen separates from the frame
- The phone rocks on a flat table
- The case feels unusually hot while charging
- A power bank or laptop base bulges

## Why batteries swell

Age, heat, cheap chargers and deep discharge cause gas to build up inside the cell. Once it swells, it will not go back.

## What to do right now

Stop charging, switch the device off and keep it away from flammable items. Bring it in for a [battery replacement](/mobile-repair/battery-replacement). Do not leave it charging overnight.

## What not to do

Do not press or puncture the battery, do not use a heat gun, and do not keep using the phone "until it breaks". A damaged cell can overheat.

## Replacement

We replace the battery, check the charging circuit and test the phone before returning it. A power bank with a swollen cell should be retired, not repaired. Message us with the model and a photo and we will advise.`,
    faqs: [
      { question: 'Is a swollen battery dangerous?', answer: 'It can be. Stop charging and replace it promptly.' },
      { question: 'Why does my battery swell?', answer: 'Heat, age, damage and poor chargers are the usual causes.' },
      { question: 'Can a swollen power bank be fixed?', answer: 'No. It should be replaced, and the old one disposed of safely.' }
    ]
  }
];
