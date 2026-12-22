import type { BlogPost } from './blogs';

/**
 * Guides added from the Google Analytics report of 24 Nov to 21 Dec 2026.
 * That report showed the power bank, PlayStation and phone repair pages
 * holding visitors best, and most visitors coming from Biratnagar, Kathmandu,
 * Damak and Dharan. Each guide covers a question that was not yet answered on
 * the site. Prices are only the ones already listed on the product pages and
 * the repair price page; repair advice is general workshop practice.
 */
const common = {
  intent: 'Informational',
  isPillar: false,
  publishedDate: '2026-12-22'
};

export const trafficGuidePosts: BlogPost[] = [
  {
    ...common,
    id: 'traffic-guide-1',
    title: 'Power Bank Price in Nepal: 10,000, 20,000 and 50,000mAh Compared',
    h1: 'Power bank price in Nepal: which capacity is worth buying?',
    slug: 'power-bank-price-nepal-10000-20000-50000mah-compared',
    cluster: 'power-banks',
    primaryQuery: 'power bank price in Nepal',
    secondaryQueries: ['best power bank in Nepal', '10000mah power bank price Nepal', '20000mah power bank price Nepal', '50000mah power bank Nepal'],
    targetAudience: 'Buyers in Itahari, Biratnagar, Kathmandu and across Nepal comparing power bank sizes and budgets.',
    problemSolved: 'Shows what each capacity costs at our shop, how many phone charges it gives and which one suits daily use, travel or power cuts.',
    parentClusterUrl: '/power-banks',
    relatedClusterSlugs: [],
    outline: ['What each capacity gives you', 'Prices listed at our shop', 'Which size for which person', 'What the warranty line means', 'Before you pay'],
    readTime: '6 min read',
    seoTitle: 'Power Bank Price in Nepal: 10,000 to 50,000mAh',
    seoDescription: 'Power bank prices in Nepal by capacity: 10,000mAh from रू 1,999, 20,000mAh from रू 2,899 and 50,000mAh at रू 6,000. Which size to buy and why.',
    image: '/images/power-bank-compact.webp',
    excerpt: 'A plain comparison of 10,000, 20,000 and 50,000mAh power banks with the prices listed at our Itahari shop, and which one suits which person.',
    content: `The number printed on a power bank, such as 10,000mAh or 20,000mAh, is its size. A bigger size costs more, weighs more and takes longer to recharge. The right choice depends on how you use it, not on buying the biggest number you can afford.

## What each capacity gives you

Real use is always less than the label, because some energy is lost as heat during charging. As a rule of thumb for a typical phone:

- **10,000mAh** gives about two to two and a half phone charges. It fits a pocket and suits daily carry.
- **20,000mAh** gives about four to five charges. It suits a long day out, a bus journey or sharing between two people.
- **50,000mAh** gives several days of phone use and can keep a few devices going through a long power cut. It is large and heavy, so it is for camping, fieldwork and home backup rather than a pocket.

The longer explanation is in [power bank capacity in real-world use](/blog/power-bank-capacity-mah-real-world-use).

## Prices listed at our shop

These are the prices currently listed on our [power bank page](/power-banks). Stock and prices can change, so confirm on WhatsApp before you travel.

| Capacity | Listed price range | Notes |
|---|---|---|
| 10,000mAh | रू 1,999 to रू 4,200 | Slim 20W PD model at the low end; built-in cable models cost more |
| 20,000mAh | रू 2,899 to रू 5,000 | 22.5W fast charging models in this range |
| 20,000mAh, 65W | रू 5,499 | Powers USB-C laptops as well as phones |
| 50,000mAh | रू 6,000 | MY POWER M512 with carry strap |

A higher price inside the same capacity usually buys a feature, not more battery: a built-in cable, a magnetic wireless pad, a digital percentage display or a higher output in watts.

## Which size for which person

- **Student or office worker:** 10,000mAh. Light enough to forget in your bag. See the [10,000mAh power banks](/power-banks).
- **Traveller or someone who is out all day:** 20,000mAh with 22.5W output.
- **Laptop user:** the 65W 20,000mAh model, because ordinary power banks cannot power a laptop. Check that your laptop charges over USB-C first. Our [laptop accessories page](/laptop-computer-accessories) has related chargers.
- **Load-shedding, camping or fieldwork:** 50,000mAh.

## What the warranty line means

Our listed power banks carry either a one year or a six month replacement warranty, shown on each product page. Keep the bill. A replacement warranty is only useful if you can show when you bought it.

## Before you pay

Check that the output (in watts) matches your phone, that the cable you already own fits the port, and that the capacity is honest. A very large capacity at a very low price is a warning sign, because the cells inside are often smaller than the label says. Our guide on [how to compare power bank output ratings](/blog/how-to-compare-power-bank-output-ratings) explains what to read on the label, and [how to choose a power bank in Nepal](/blog/how-to-choose-power-bank-nepal) covers the rest.

If a power bank you own swells, gets very hot or stops charging, stop using it and see our [power bank repair](/gadget-repair/power-bank-repair) page.`,
    faqs: [
      { question: 'What is the price of a 10,000mAh power bank in Nepal?', answer: 'At our shop the 10,000mAh models are listed from रू 1,999 to रू 4,200, depending on output, display and whether it has built-in cables. Confirm current stock on WhatsApp.' },
      { question: 'Which is better, 10,000mAh or 20,000mAh?', answer: '10,000mAh is better for a pocket and daily carry. 20,000mAh gives about twice the charges and suits long days or sharing, but it is heavier and takes longer to recharge.' },
      { question: 'Can a power bank charge a laptop?', answer: 'Only a power bank with high USB-C Power Delivery output, such as a 65W model, can charge a USB-C laptop. Ordinary 10,000 or 20,000mAh models at 20W or 22.5W are made for phones.' },
      { question: 'Can I take a power bank on a flight?', answer: 'Power banks go in hand luggage, not checked luggage. Airlines set their own limits on capacity, so check with your airline. Our listed 10,000 and 20,000mAh models are flight-safe sizes.' }
    ]
  },
  {
    ...common,
    id: 'traffic-guide-2',
    title: 'PS4 and PS5 Overheating, Loud Fan or Shutting Off: Causes and Fixes',
    h1: 'PS4 or PS5 overheating, loud or switching off? What to check',
    slug: 'ps4-ps5-overheating-loud-fan-shutting-off-fix-nepal',
    cluster: 'gadget-repair',
    primaryQuery: 'PS4 overheating fix Nepal',
    secondaryQueries: ['PS5 loud fan', 'PS4 shuts off while playing', 'PlayStation repair Itahari', 'PS4 fan noise fix'],
    targetAudience: 'PlayStation owners in Itahari, Morang, Sunsari and eastern Nepal whose console gets hot or shuts down during games.',
    problemSolved: 'Separates simple airflow problems you can fix at home from dust-clogged fans and heat-paste faults that need a workshop.',
    parentClusterUrl: '/gadget-repair/playstation-repair',
    relatedClusterSlugs: [],
    outline: ['Why consoles overheat', 'Free checks at home', 'What not to do', 'When it needs the bench', 'Asking for an estimate'],
    readTime: '5 min read',
    seoTitle: 'PS4 / PS5 Overheating or Loud Fan? Fixes in Nepal',
    seoDescription: 'PS4 or PS5 loud, hot or switching off during games? Check airflow and dust first, then learn when fan cleaning or a bench repair is needed near Itahari.',
    image: '/images/playstation-board-rework.webp',
    excerpt: 'A loud, hot console is usually a heat problem that grows slowly. Check these things before the console shuts down for good.',
    content: `A PlayStation that sounds like a hairdryer, feels very hot or switches itself off in the middle of a game is telling you it cannot get rid of its heat. This usually builds up over months, and it is often fixable if you act early.

## Why consoles overheat

A console pulls cool air in, passes it over a heatsink and pushes hot air out. Three things break that chain:

- **Dust.** Fans and heatsink fins slowly fill with dust, especially in homes near roads or fields. Less air passes through, so the fan spins faster and louder.
- **Dried heat paste.** The paste between the chip and the heatsink hardens over the years. Heat no longer moves into the heatsink well.
- **Bad placement.** A console in a closed cabinet, pushed against a wall or stacked under other devices recirculates its own hot air.

## Free checks at home

1. Move the console somewhere open, with a few centimetres free on every side, and not on a carpet or bed.
2. Look at the vents with a torch. Visible grey fluff means dust.
3. With the console off and unplugged, gently clear the outside vents with a soft brush or a hand-held blower. Do not push anything into the vents.
4. Play a short game and listen. If the fan is quieter than before, the problem was airflow.
5. Try a different power socket and cable. A loose power lead can also cause sudden shutdowns that look like overheating.

## What not to do

Do not open the console unless you know how, because the warranty seals, ribbon cables and thermal parts are easy to damage. Do not use a vacuum cleaner directly on the fan, because it can spin the fan beyond its speed and create static. Do not keep playing a console that smells burnt or shuts off within a minute of starting.

## When it needs the bench

If cleaning the vents does not help, the technician opens the console, cleans the fan and heatsink fully, replaces the heat paste where needed and checks the fan and power parts. A console that shuts off even when cool may have a power or board fault rather than a heat fault. We check the simple causes first and quote before any paid work. See our [PlayStation repair page](/gadget-repair/playstation-repair) and the related guides for [no display on PS4 and PS5](/blog/ps4-ps5-no-display-hdmi-repair-nepal) and [Xbox that will not turn on](/blog/xbox-wont-turn-on-fix-nepal).

## Asking for an estimate

Send the console model (PS4, PS4 Slim, PS4 Pro or PS5), what you hear, how long it runs before it shuts off and a photo of the vents. We reply on WhatsApp with the likely cause and the price range. Customers from Biratnagar, Dharan and Damak can ask about courier before sending; see [sending a device for repair by courier](/blog/send-phone-for-repair-courier-biratnagar-dharan-damak).`,
    faqs: [
      { question: 'Why is my PS4 so loud?', answer: 'Usually the fan is working hard because dust has blocked the vents and heatsink, or the heat paste has dried out. Moving the console to open space and clearing the outside vents can help. If it stays loud, it needs a proper clean.' },
      { question: 'Why does my PS5 shut off while I play?', answer: 'The console shuts off to protect itself when it gets too hot, or when the power supply or the power lead is faulty. Check airflow and the power socket first. If it still shuts off, it needs a bench check.' },
      { question: 'Can I clean a PlayStation myself?', answer: 'Cleaning the outside vents with a soft brush is fine. Opening the console risks damaging cables and seals, so we suggest leaving that to a technician.' },
      { question: 'How much does PlayStation repair cost?', answer: 'Our PlayStation repair page lists an estimated range of रू 800 to रू 9,500 depending on the fault. We confirm the price after the bench check and before any paid work.' }
    ]
  },
  {
    ...common,
    id: 'traffic-guide-3',
    title: 'Phone Touch Not Working or Touching by Itself: Causes and Fixes',
    h1: 'Phone touch not working or touching by itself? Try this first',
    slug: 'phone-touch-not-working-ghost-touch-fix-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone touch not working fix Nepal',
    secondaryQueries: ['mobile ghost touch problem', 'phone screen not responding', 'touch screen repair Itahari', 'phone screen replacement Itahari'],
    targetAudience: 'Phone owners in Itahari, Biratnagar, Dharan and Morang whose screen ignores touches or taps by itself.',
    problemSolved: 'Rules out a screen protector, wet hands or a software glitch before paying for a display replacement.',
    parentClusterUrl: '/mobile-repair/screen-replacement',
    relatedClusterSlugs: ['screen-replacement'],
    outline: ['Check the simple causes', 'Restart and update', 'Signs of a display fault', 'Signs of a water or drop fault', 'What repair involves'],
    readTime: '5 min read',
    seoTitle: 'Phone Touch Not Working or Ghost Touch? Fixes',
    seoDescription: 'Phone touch not responding, or tapping by itself? Check the protector, charger and a restart first, then learn when the display needs replacing in Itahari.',
    image: '/images/phone-screen-replacing.webp',
    excerpt: 'Touch problems are not always a broken screen. Rule out the cheap causes first, then decide on a repair.',
    content: `When the screen stops answering your finger, or opens apps and types letters on its own, the display is the first suspect. But a few cheap causes look exactly the same, so check these before you pay for a new screen.

## Check the simple causes

- **Wet or oily fingers.** Dry your hands and the screen. Moisture on the glass makes touch jump around.
- **A bad screen protector.** A cracked, bubbled or very thick protector can block touches in patches. Peel it off and test.
- **A cheap charger.** Some low-quality chargers inject electrical noise, which makes the screen tap itself only while charging. Try your original charger and cable.
- **A tight case.** A case that presses on the screen edge can register a constant touch.

## Restart and update

Restart the phone. If that does not help, boot into safe mode (the method differs by brand) and see whether the problem disappears. If it does, an app is the cause, not the hardware. Also install any pending system update, because touch bugs are sometimes fixed in software. Back up your data before a factory reset, and only reset as a last software step. See [protecting your data before phone repair](/blog/protect-data-before-phone-repair).

## Signs of a display fault

The display or its touch layer is likely at fault when:

- touch fails in the same area of the screen every time, or in a line from edge to edge
- the screen shows lines, flicker or colour patches too
- there is a crack, even a small one, that began the problem
- the problem started after a drop and stays in safe mode

In these cases the fix is a [screen replacement](/mobile-repair/screen-replacement). Read [original vs aftermarket phone screens](/blog/original-vs-aftermarket-phone-screen-nepal) so you know what you are choosing, and check the [repair price page](/repair-price) for the range of screen costs.

## Signs of a water or drop fault

A phone that began touching by itself after it got wet may have moisture or corrosion under the display or on the board. Switch it off and do not charge it; see [what to do when a phone falls in water](/blog/phone-fell-in-water-what-to-do-nepal). A drop can also loosen the display cable inside, which is a quick fix on the bench.

## What repair involves

We check the phone first, which is free, and tell you whether the touch layer, the display cable or the whole display is at fault. You approve the price before any paid work starts. Many screen replacements take 45 to 90 minutes if the part is in stock. Send your model and a short video of the problem on WhatsApp for a quick opinion before you travel.`,
    faqs: [
      { question: 'Why does my phone touch by itself?', answer: 'Common causes are a damaged display, moisture on the screen, a poor charger, a faulty screen protector or an app glitch. If it also happens in safe mode, the display is the likely cause.' },
      { question: 'Can a software update fix touch problems?', answer: 'Sometimes. If the problem started after an update or only happens in one app, a newer update or an app reinstall can fix it. If touch fails in one fixed area, it is usually hardware.' },
      { question: 'Is it worth replacing the screen?', answer: 'If the phone is otherwise healthy, usually yes. If the repair costs close to a replacement phone, we say so honestly. See our guide on repair or replace for the thinking behind it.' }
    ]
  },
  {
    ...common,
    id: 'traffic-guide-4',
    title: 'Phone Hanging or Lagging? Causes and Fixes Before You Repair',
    h1: 'Phone hanging, slow or lagging? What to check',
    slug: 'phone-hanging-slow-lagging-causes-fixes-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone hanging problem fix Nepal',
    secondaryQueries: ['mobile phone slow fix', 'phone lagging solution', 'phone software repair Itahari', 'phone stuck restarting'],
    targetAudience: 'Phone owners in Itahari, Morang and Sunsari whose phone has become slow, freezes or restarts on its own.',
    problemSolved: 'Walks through storage, updates, heat and battery checks and explains when a software repair or battery change is the real answer.',
    parentClusterUrl: '/mobile-repair/software-repair',
    relatedClusterSlugs: ['software-repair', 'battery-replacement'],
    outline: ['Check storage first', 'Restart and update', 'Heat and battery', 'Apps that cause trouble', 'When it needs software repair'],
    readTime: '5 min read',
    seoTitle: 'Phone Hanging or Lagging? Causes and Fixes in Nepal',
    seoDescription: 'Phone hanging, slow or freezing? Check storage, updates, heat and battery health first, then learn when software repair or a battery change helps near Itahari.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'A slow phone is usually full storage, a weak battery or an app problem. Check these in order before paying for anything.',
    content: `A phone that takes long to open apps, freezes on the keyboard or restarts by itself is annoying, but it is rarely a dead phone. Most cases come down to a handful of causes.

## Check storage first

When the storage is nearly full, the phone has no room to work, and it slows down badly. Open Settings, look at storage and clear what you do not need: old videos, downloaded files, WhatsApp media and unused apps. Aim to keep at least 10 to 15 percent free. Our guide on [freeing up phone storage](/blog/phone-storage-full-how-to-free-up-space-nepal) goes step by step.

## Restart and update

Restart the phone. Many background problems clear on a restart. Then install pending system and app updates, because old versions leave bugs behind. If the phone is several years old, new updates may stop coming, and heavier apps may simply outgrow its memory. How much memory a phone needs is explained in [how much RAM and storage a phone needs](/blog/smartphone-ram-storage-guide).

## Heat and battery

A hot phone slows itself down to protect the chip. A worn battery can cause sudden shutdowns and slowdowns, because it cannot deliver power when the phone asks for it. If your phone gets hot while charging or the percentage jumps around, read [phone overheating causes](/blog/phone-overheating-causes-solutions) and [how to check battery health](/blog/how-to-check-phone-battery-health-nepal). A worn battery is replaced on the [battery replacement](/mobile-repair/battery-replacement) page.

## Apps that cause trouble

- Remove apps you do not use, especially ones that run in the background.
- Clear the cache of the apps that feel slowest.
- Install apps only from the official store. Unknown apps are a common cause of pop-ups and slowdowns.
- Turn off animations in developer options if the phone is old.

## When it needs software repair

If the phone still freezes after these steps, restarts in a loop or sticks on the logo, the system itself may be damaged. A technician can reinstall or repair the software. That is a software job, not a part replacement, and the price is usually at the low end of our [repair price list](/repair-price). Back up what you can first, and read [protecting your data before repair](/blog/protect-data-before-phone-repair). If it is stuck on the logo, see [bootloop and stuck-on-logo repair](/blog/phone-stuck-on-logo-bootloop-repair-nepal).

See the [software repair service](/mobile-repair/software-repair) or message the model and the symptom on WhatsApp for advice before you travel.`,
    faqs: [
      { question: 'Why is my phone suddenly slow?', answer: 'The usual reasons are nearly full storage, a pending update, too many background apps, heat or a worn battery. Start by freeing storage and restarting.' },
      { question: 'Will a factory reset fix a slow phone?', answer: 'It often helps with software problems, but it erases your data, so back up first. If the slowness is caused by a worn battery or full storage from large files, a reset alone will not fix it.' },
      { question: 'Can a new battery make my phone faster?', answer: 'It can fix slowdowns and sudden shutdowns that come from a battery that no longer delivers enough power. It will not make an old chip faster.' }
    ]
  },
  {
    ...common,
    id: 'traffic-guide-5',
    title: 'SIM Not Detected or No Network on Your Phone: What to Try',
    h1: 'SIM not detected or no network? Checks before repair',
    slug: 'sim-not-detected-no-network-signal-phone-fix-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'SIM not detected phone fix Nepal',
    secondaryQueries: ['mobile no network problem', 'no signal phone fix', 'SIM card not working phone', 'phone repair Itahari'],
    targetAudience: 'Phone owners in eastern Nepal whose phone says no SIM or shows no signal.',
    problemSolved: 'Separates a bad SIM, a settings problem, a dirty tray and a board-level network fault.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: [],
    outline: ['Test the SIM in another phone', 'Reseat the SIM and clean the tray', 'Settings and updates', 'IMEI and registration', 'When it is a hardware fault'],
    readTime: '5 min read',
    seoTitle: 'SIM Not Detected or No Network? Phone Fixes Nepal',
    seoDescription: 'Phone says no SIM or has no signal? Test the SIM in another phone, reseat the tray, check IMEI and settings, then learn when a repair is needed in Itahari.',
    image: '/images/phone-lineup.jpg',
    excerpt: 'Most no-signal problems are the SIM, the tray or a setting. Work through these steps before you assume the phone is faulty.',
    content: `A phone that says "No SIM card" or shows no bars can feel broken, but the cause is often outside the phone's main board. Follow these steps in order.

## Test the SIM in another phone

Put your SIM into a friend's phone. If it works there, the SIM is fine and the fault is in your phone. If it fails there too, the SIM is damaged or deactivated, and your network operator can replace it. Do the reverse test too: put another working SIM into your phone.

## Reseat the SIM and clean the tray

Switch the phone off, remove the SIM tray with the proper pin and look at the SIM gold contacts. Wipe the SIM and the tray gently with a dry, soft cloth. A bent tray, a SIM cut to the wrong size or a loose fit leaves the contacts touching badly. Insert it again and switch the phone on.

## Settings and updates

- Switch airplane mode on for ten seconds, then off.
- Restart the phone.
- In network settings, choose automatic network selection, and try 4G or "auto" instead of a fixed network mode.
- Reset network settings (this removes saved Wi-Fi passwords, not your photos).
- Install the latest system update.

## IMEI and registration

Each phone has an IMEI number, shown by dialling *#06#. In Nepal, phones need to be registered on the national system to work on the network, and a phone with a missing or invalid IMEI may lose signal. If the IMEI shows blank or "null", that is a software or board problem, not a settings one. Read [how to check IMEI and warranty in Nepal](/blog/imei-check-nepal-verify-phone) and [phone warranty and MDMS check](/blog/check-phone-warranty-mdms-authenticity-nepal). Rules and procedures change, so confirm current steps with the NTA or a registered seller.

## When it is a hardware fault

If a known good SIM still fails and the IMEI is fine, the SIM reader, the antenna connection or a board component may be damaged, often after a drop or water. Water-damaged phones should be handled quickly; see [what to do when a phone falls in water](/blog/phone-fell-in-water-what-to-do-nepal). Bring the phone for a free bench check, and we will tell you which part is at fault and the price before any paid work.

Send your model and what the screen shows to the shop on WhatsApp, or see our [mobile repair page](/mobile-repair). Customers from outside Itahari can ask about courier first.`,
    faqs: [
      { question: 'Why does my phone say No SIM?', answer: 'The SIM may be dirty, loose, damaged or in the wrong tray, or the SIM reader inside the phone may have failed. Test the SIM in another phone to find out which.' },
      { question: 'Why does my phone show no network but the SIM is fine?', answer: 'It could be a network setting, a missing IMEI or an antenna or board fault. Reset network settings and check the IMEI by dialling *#06# before taking it for repair.' },
      { question: 'Can this be fixed without losing my data?', answer: 'Usually yes. SIM reader and antenna repairs do not touch your storage. We still suggest backing up if the phone can start.' }
    ]
  },
  {
    ...common,
    id: 'traffic-guide-6',
    title: 'Microphone or Earpiece Not Working During Calls: Phone Fixes',
    h1: 'People cannot hear you on calls? Mic and earpiece checks',
    slug: 'phone-microphone-earpiece-not-working-calls-fix-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'phone mic not working during calls',
    secondaryQueries: ['earpiece sound low', 'phone speaker not working calls', 'mobile loudspeaker repair Itahari', 'phone speaker problems'],
    targetAudience: 'Phone owners in Itahari, Morang and Sunsari with a muffled, silent or very low call sound.',
    problemSolved: 'Finds out whether the fault is dust, a case, software or a failed part, and what the repair involves.',
    parentClusterUrl: '/mobile-repair',
    relatedClusterSlugs: [],
    outline: ['Which side is not working', 'Clean the openings', 'Software and permissions', 'Water and drop damage', 'What repair costs'],
    readTime: '5 min read',
    seoTitle: 'Phone Mic or Earpiece Not Working in Calls? Fix',
    seoDescription: 'Cannot hear the caller, or they cannot hear you? Check the mic, earpiece and speaker openings, settings and water damage first, then see repair options.',
    image: '/images/phone-screen-suction-cup-replacement.webp',
    excerpt: 'If a caller cannot hear you or you cannot hear them, work out which part is silent before you repair anything.',
    content: `A call problem has two sides. Either the other person cannot hear you, which points to the microphone, or you cannot hear them, which points to the earpiece or the loudspeaker.

## Which side is not working

1. Make a call on speaker. If you can hear on speaker but not in the earpiece, the earpiece is the problem.
2. Record a short voice note and play it back. If it is silent or very quiet, the microphone is the problem.
3. Play music at a normal volume. If the loudspeaker is crackly or dead, it is the speaker, which is covered in [phone speaker problems](/blog/phone-speaker-problems-causes-solutions).

## Clean the openings

Dust, pocket lint and screen protector edges block the tiny holes. Look at the bottom edge for the microphone hole and at the top of the screen for the earpiece grille. Remove the case and any protector that covers them. Clean gently with a soft brush. Do not use a pin to poke the hole, because it can break the microphone membrane.

## Software and permissions

- Restart the phone, and test with a different calling app to see if the problem is in one app.
- Check that the app has permission to use the microphone.
- Disconnect Bluetooth devices. A forgotten connected earbud can take the call audio.
- Turn off noise cancellation for a test, and install any pending update.

## Water and drop damage

If the problem began after the phone got wet, moisture on the microphone or earpiece is likely, and the board may be at risk too. Switch the phone off and see [what to do when a phone falls in water](/blog/phone-fell-in-water-what-to-do-nepal). After a hard drop, the connector for the bottom board or the microphone can come loose.

## What repair costs

Earpiece and loudspeaker repair is listed at रू 600 to रू 2,200 on our [repair price page](/repair-price), with a 30 day warranty. Microphone and charging board work may differ because the microphone often sits on the charging board; we check it and confirm the price before any paid work. See [charging port repair](/mobile-repair/charging-port-repair) if the charging port is also loose.

Send the model and which side is silent on WhatsApp, and we will tell you what is likely and what to expect before you come or send the phone.`,
    faqs: [
      { question: 'Why can people not hear me on calls?', answer: 'The microphone hole may be blocked, the app may lack permission, an earbud may be connected by Bluetooth or the microphone may be faulty. Record a voice note to test it.' },
      { question: 'How much does earpiece or speaker repair cost?', answer: 'Our repair price page lists earpiece or loudspeaker repair at रू 600 to रू 2,200 depending on the model. The final price is confirmed after the check.' },
      { question: 'Does a mic problem mean water damage?', answer: 'Not always. Dust and software settings are more common. If the phone also got wet, treat it as water damage and bring it in early.' }
    ]
  }
];
