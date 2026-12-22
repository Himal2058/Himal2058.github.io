import type { BlogPost } from './blogs';

/**
 * Gadget, console, audio, laptop and TV repair guides.
 * Each post supports one of the /gadget-repair or /electronics-repair pages
 * and answers a question people in Itahari, Morang and Sunsari search for.
 */
export const gadgetRepairPosts: BlogPost[] = [
  {
    id: "gadget-repair-topic-1",
    title: "PS4 or PS5 No Display? HDMI Port and Picture Faults Explained",
    h1: "PS4 or PS5 turns on but shows no picture? What to check",
    slug: "ps4-ps5-no-display-hdmi-repair-nepal",
    cluster: "gadget-repair",
    primaryQuery: "PS4 PS5 no display fix Nepal",
    secondaryQueries: ["PS5 HDMI port repair Itahari", "PS4 no signal on TV", "PlayStation repair Morang", "PS5 blue light no picture"],
    intent: "Problem-Solving",
    targetAudience: "PlayStation owners in Itahari, Dharan, Biratnagar and Morang whose console powers on but the TV shows no signal.",
    problemSolved: "Separates cable, TV and video-setting problems you can fix at home from a damaged HDMI port or HDMI chip that needs bench repair.",
    parentClusterUrl: "/gadget-repair/playstation-repair",
    relatedClusterSlugs: ["playstation-repair", "almost-anything-electronic-repair"],
    outline: [
      "Rule out the cable and the TV first",
      "Reset the video output in Safe Mode",
      "Look at the HDMI port with a torch",
      "Blue light, white light and what they suggest",
      "What a bench repair involves",
      "How to ask for an estimate"
    ],
    isPillar: true,
    readTime: "7 min read",
    publishedDate: "2026-12-09",
    seoTitle: "PS4 / PS5 No Display? HDMI Repair Guide Nepal",
    seoDescription: "PlayStation turns on but no picture? Check the cable, TV input and Safe Mode video reset, then learn when a PS4 or PS5 HDMI port repair is needed in Nepal.",
    image: "/images/playstation-board-rework.webp",
    excerpt: "The console hums, the light is on, but the TV says no signal. Most of the time it is the cable or a setting. Sometimes it is the HDMI port. Here is how to tell.",
    content: `A PlayStation that powers on but shows nothing on the TV is one of the most common console problems we are asked about in Morang and Sunsari. Before you assume the console is dead, work through the checks below in order. The first three cost nothing.

## Rule out the cable and the TV first

Swap the HDMI cable for one you know works, ideally the cable that came with the console. Then try a different HDMI input on the TV, and if you can, a different TV or monitor altogether. Many "no display" consoles we see turn out to have a cable that was bent sharply behind a TV cabinet.

Also check the TV's input selection. Some TVs do not switch automatically, and some older TVs struggle with the 4K or HDR signal a PS5 sends by default.

## Reset the video output in Safe Mode

If the cable and TV are fine, reset the console's video output:

1. Switch the console fully off, not into rest mode.
2. Press and hold the power button. Release it after the second beep, about seven seconds later.
3. Connect the controller with a USB cable and press the PS button.
4. Choose **Change Video Output** (PS5) or **Change Resolution** (PS4) and pick a lower resolution such as 1080p or 720p.

If a picture appears in Safe Mode, the console hardware is probably fine and the problem was a resolution or HDR setting the TV could not handle.

## Look at the HDMI port with a torch

Shine a torch into the console's HDMI port. You are looking for:

- pins that are bent, flattened or missing
- a tongue in the middle of the port that is cracked or pushed to one side
- a port that wobbles when the cable is inserted

A port damaged by a falling console or a cable yanked out at an angle is a very common fault. Do not keep forcing a cable into a damaged port, because a bent pin can short against its neighbour and damage the HDMI chip behind it.

## Blue light, white light and what they suggest

On a PS4, a pulsing blue light that never turns white often points to a power, storage or video fault. On a PS5, a light bar that shows briefly and then goes off can point to a power supply or overheating issue rather than a display fault. These patterns help us narrow things down, but they are not a diagnosis on their own.

## What a bench repair involves

If the port is physically damaged, the repair is a micro-soldering job: the old port is removed from the motherboard, the pads are cleaned, and a new port is fitted and tested on a known-good TV. If the HDMI controller chip has failed, the work is more involved and depends on parts.

At Himal Electronics we test the console on our own display first, so you know whether the fault is in the console, the cable or the TV before you approve any paid work.

## How to ask for an estimate

Send us the model (PS4, PS4 Slim, PS4 Pro, PS5 disc or digital), what the light does when you switch it on, whether it was dropped, and a clear photo of the HDMI port. We reply with the likely fault and a price range on WhatsApp. The final price is confirmed after inspection and before work starts.`,
    faqs: [
      { question: "Can a PS5 HDMI port be replaced?", answer: "Yes. A damaged HDMI port can be replaced by micro-soldering a new port onto the motherboard. The price depends on whether the HDMI chip behind the port is also damaged, which is checked on the bench." },
      { question: "Why does my PS4 show a blue light but no picture?", answer: "It can be a cable, TV or resolution problem, a damaged HDMI port, or a storage or power fault. Try another cable and TV, then a Safe Mode video reset before booking a repair." },
      { question: "Do you repair PlayStations from Dharan and Biratnagar?", answer: "Yes. Message the model and symptoms first. The shop will confirm the repair and the best way to bring the console in." }
    ]
  },
  {
    id: "gadget-repair-topic-2",
    title: "Xbox Won't Turn On? Checks for Series S, Series X and Xbox One",
    h1: "Xbox won't turn on: what to check before a repair",
    slug: "xbox-wont-turn-on-fix-nepal",
    cluster: "gadget-repair",
    primaryQuery: "Xbox not turning on fix Nepal",
    secondaryQueries: ["Xbox Series S repair Itahari", "Xbox One power supply fault", "Xbox repair Morang", "Xbox turns on then off"],
    intent: "Problem-Solving",
    targetAudience: "Xbox owners in Morang and Sunsari whose console does not power on, or switches off after a few seconds.",
    problemSolved: "Walks through the power reset, socket and power supply checks, and explains which faults need a technician.",
    parentClusterUrl: "/gadget-repair/xbox-repair",
    relatedClusterSlugs: ["xbox-repair", "almost-anything-electronic-repair"],
    outline: [
      "Do a full power cycle",
      "Check the socket, cable and stabiliser",
      "External power brick on Xbox One",
      "Turns on and then switches off",
      "Overheating and dust",
      "When to bring it in"
    ],
    isPillar: false,
    readTime: "6 min read",
    publishedDate: "2026-12-09",
    seoTitle: "Xbox Won't Turn On? Troubleshooting Guide Nepal",
    seoDescription: "Xbox Series S, Series X or Xbox One not turning on? Try a power cycle, socket and cable checks, then see when an Xbox power supply repair is needed in Nepal.",
    image: "/images/console-board-repair.webp",
    excerpt: "A silent Xbox is not always a dead Xbox. A full power cycle, a different socket and a look at the cable solve more cases than you would expect.",
    content: `Voltage dips and load-shedding are part of life in eastern Nepal, and consoles are sensitive to them. When an Xbox refuses to start, these are the checks we go through at the counter.

## Do a full power cycle

Hold the Xbox button on the front of the console for about ten seconds until it shuts down completely. Unplug the power cable from the wall for at least two minutes, plug it back in, and press the Xbox button once.

This clears a stuck power state, which is common after a sudden power cut while the console was in sleep or "instant-on" mode.

## Check the socket, cable and stabiliser

- Plug the console directly into a wall socket you know works, without an extension board.
- If you use a voltage stabiliser or UPS, try without it once. A failing stabiliser can deliver unstable power.
- Series S and Series X use a figure-eight power cable. Look along it for kinks, cuts or a loose fit at the console end.

## External power brick on Xbox One

The original Xbox One uses an external power brick with a small light. Solid white or orange means the brick is in standby or on, and no light at all means the brick is not getting power or has failed. A replacement brick is often a simpler fix than a console repair.

The Xbox One S, One X, Series S and Series X have the power supply inside the console, so a fault there needs the case opened.

## Turns on and then switches off

If the console starts and then shuts down after a few seconds, the usual suspects are the internal power supply, a failing fan, or overheating protection. Leave the console to cool, make sure the vents are clear, and try again. If it keeps cutting out, stop using it, because repeated restarts under a power fault can make things worse.

## Overheating and dust

Consoles kept in closed TV cabinets collect dust and run hot. A console that is loud, hot to touch, and shuts down during games often needs internal cleaning and fresh thermal paste. This is a bench job; please do not open the console with household tools.

## When to bring it in

Bring the console in, or message us first, if:

- nothing happens after a power cycle on a known-good socket
- you smell burning or hear clicking from inside
- it shuts down repeatedly even when cool

Send the model, what happens when you press the power button, and whether there was a recent power cut or storm. At Himal Electronics we test the power supply and fan, explain the fault and the price, and only start the repair once you approve.`,
    faqs: [
      { question: "Can a power cut damage an Xbox?", answer: "A sudden cut or a voltage spike can leave the console stuck or, in some cases, damage the power supply. A full power cycle fixes the first case; a damaged supply needs inspection." },
      { question: "Is it safe to use my Xbox with a stabiliser?", answer: "A good-quality stabiliser or UPS helps in areas with unstable voltage, but a failing one can cause problems. If the console will not start, test it directly on a wall socket once." },
      { question: "How long does an Xbox power supply repair take?", answer: "It depends on the fault and parts. The shop confirms the timing after diagnosis and before you approve the repair." }
    ]
  },
  {
    id: "gadget-repair-topic-3",
    title: "Bluetooth Speaker Not Charging or No Sound? JBL and Marshall Fixes",
    h1: "Bluetooth speaker not charging or no sound: causes and repair",
    slug: "bluetooth-speaker-not-charging-repair-nepal",
    cluster: "gadget-repair",
    primaryQuery: "JBL speaker not charging Nepal",
    secondaryQueries: ["Bluetooth speaker repair Itahari", "Marshall speaker repair Nepal", "speaker charging port repair", "JBL no sound fix"],
    intent: "Problem-Solving",
    targetAudience: "Owners of JBL, Marshall, Sony and unbranded Bluetooth speakers in Itahari, Dharan and Biratnagar.",
    problemSolved: "Explains how to tell a charging port fault from a dead battery or a blown driver, and when a speaker is worth repairing.",
    parentClusterUrl: "/gadget-repair/speaker-repair",
    relatedClusterSlugs: ["speaker-repair", "power-bank-repair"],
    outline: [
      "Charging: cable, adapter and port",
      "A speaker that only works while plugged in",
      "Turns on but no sound, or distorted sound",
      "Pairing problems and resets",
      "Water exposure",
      "Is it worth repairing?"
    ],
    isPillar: false,
    readTime: "6 min read",
    publishedDate: "2026-12-09",
    seoTitle: "Bluetooth Speaker Not Charging? Repair Guide Nepal",
    seoDescription: "JBL or Marshall speaker not charging, no sound or crackling? Learn the common causes and when a Bluetooth speaker charging port or battery repair makes sense.",
    image: "/images/jbl-speaker-repair.webp",
    excerpt: "Most speaker faults fall into three groups: charging, battery and sound. Each one points to a different part inside, and a different price.",
    content: `Portable speakers live hard lives: on picnic mats, in bags, next to wedding sound systems and on dusty shelves. Here is how we sort out the common faults.

## Charging: cable, adapter and port

Start with a different cable and a different adapter. Many speakers charge over USB-C or micro-USB, and a damaged cable is the most common cause of "not charging".

If a known-good cable still does nothing, look into the charging port. Sand, lint and corrosion collect there, especially on speakers with rubber flaps that were left open. A loose port that charges only at one angle usually has a cracked solder joint or broken pins.

## A speaker that only works while plugged in

If the speaker plays while the cable is connected but switches off as soon as you unplug it, the battery is the likely culprit. Lithium cells lose capacity with age and heat. Replacing the battery with a correctly matched cell usually brings the speaker back to normal running time.

Never keep charging a speaker that has swollen, cracked its case, or become hot to touch. Switch it off and bring it in.

## Turns on but no sound, or distorted sound

- **No sound at all, but it pairs:** often an amplifier fault or a disconnected driver cable.
- **Crackling or rattling at higher volume:** often a torn or loose driver cone, or a passive radiator that has come unstuck.
- **Sound from only one side:** a failed driver or a loose connector inside.

Driver replacement depends on finding a matching part, so we check availability before quoting.

## Pairing problems and resets

Before assuming a hardware fault, remove the speaker from your phone's Bluetooth list and pair it again. Most JBL and Marshall speakers also have a factory reset using a button combination; the manual or the brand's support page lists it for each model.

## Water exposure

Speakers rated IPX7 can survive a splash or brief immersion, but only when the port flap was closed and the seals are intact. Salt water, soapy water, or an open port can still cause corrosion. Dry the outside, do not charge it, and bring it in quickly if it stops working after water exposure.

## Is it worth repairing?

For a good-quality speaker, a port or battery repair is usually far cheaper than a new one. For a very cheap unbranded speaker, replacement can make more sense. At Himal Electronics we tell you honestly which side of that line your speaker is on before any paid work starts. Send the brand, model, the symptom and a photo of the charging port on WhatsApp for an initial estimate.`,
    faqs: [
      { question: "Can you replace a JBL speaker battery?", answer: "In most JBL models, yes. The battery is replaced with a matched cell and the speaker is tested for charging and running time before it is returned." },
      { question: "Why does my speaker crackle at high volume?", answer: "Crackling at high volume often means a damaged driver cone, a loose passive radiator or an amplifier fault. The speaker needs to be opened and tested to confirm." },
      { question: "Do you repair Marshall speakers?", answer: "Yes, Marshall speakers are assessed for charging, battery, sound and pairing faults. Parts availability is confirmed before quoting." }
    ]
  },
  {
    id: "gadget-repair-topic-4",
    title: "Laptop Not Charging or Not Turning On? A Practical Guide for Nepal",
    h1: "Laptop not charging or not turning on: what to check",
    slug: "laptop-not-charging-or-turning-on-nepal",
    cluster: "gadget-repair",
    primaryQuery: "laptop not charging Nepal",
    secondaryQueries: ["laptop repair Itahari", "laptop not turning on fix", "laptop charging port repair Morang", "laptop battery replacement Nepal"],
    intent: "Problem-Solving",
    targetAudience: "Students and office users in Itahari, Morang and Sunsari with a laptop that will not charge or start.",
    problemSolved: "Narrows the fault to the adapter, the charging port, the battery or the motherboard, with safe steps to try first.",
    parentClusterUrl: "/computer-robotics-services",
    relatedClusterSlugs: ["almost-anything-electronic-repair"],
    outline: [
      "Check the adapter light and the socket",
      "Drain the leftover charge",
      "Battery or adapter?",
      "Loose DC jack or USB-C port",
      "Turns on but the screen stays black",
      "Protect your data before a repair"
    ],
    isPillar: false,
    readTime: "7 min read",
    publishedDate: "2026-12-09",
    seoTitle: "Laptop Not Charging or Turning On? Guide Nepal",
    seoDescription: "Laptop not charging or not turning on? Check the adapter, battery, charging port and display in order. Practical steps and repair advice for Itahari and Morang.",
    image: "/images/laptop-motherboard-repair.webp",
    excerpt: "A laptop that will not start is stressful, especially before an exam or a deadline. Work through these steps in order and you will usually know where the fault is.",
    content: `We see laptops from students, offices and small businesses across Morang and Sunsari. These are the checks we run first, in the same order.

## Check the adapter light and the socket

Most laptop chargers have a small light on the brick or at the plug. If it is off, try a different wall socket. If it is still off, the adapter or its mains cable has probably failed. Look for chewed, kinked or burnt sections, especially near the laptop end of the cable.

Use only an adapter with the correct voltage, wattage and connector for your model. An underpowered adapter can make the laptop charge very slowly or not at all.

## Drain the leftover charge

A laptop can get stuck in a fault state after a power cut. Unplug the adapter. If the battery is removable, take it out. Hold the power button for 30 seconds, then reconnect only the adapter and try to start it. On laptops with built-in batteries, the manufacturer often provides a reset pinhole or a long-press procedure, listed in the manual.

## Battery or adapter?

- Laptop works on the adapter but dies when unplugged: the battery is worn out.
- Laptop shows "plugged in, not charging": the battery, its connector, or the charging circuit may be faulty.
- Battery percentage jumps or drops suddenly: the battery cells are ageing.

A battery that is swollen, lifting the keyboard or the base, must not be charged. Switch the laptop off and bring it in.

## Loose DC jack or USB-C port

If charging works only when the plug is held at an angle, the DC jack or USB-C port is loose or has a cracked joint on the motherboard. Continuing to wiggle it can burn the contacts. Many DC jacks are on a separate cable that can be replaced; others are soldered to the board.

## Turns on but the screen stays black

If you hear the fan and see keyboard lights but the screen is black, connect an external monitor or TV with HDMI. A picture there means the problem is the screen, the display cable or the backlight, not the whole laptop. No picture anywhere points to a RAM, motherboard or BIOS issue that needs bench diagnosis.

## Protect your data before a repair

If the laptop still starts, back up your files first. For most hardware repairs we do not need your password. If the laptop will not start at all, tell us whether the data is important, so we can treat the storage drive carefully during diagnosis.

Send the brand, model, what happens when you press power, and whether the adapter light is on. Himal Electronics gives an initial estimate on WhatsApp and confirms the final price after inspection, before any paid work.`,
    faqs: [
      { question: "Why is my laptop plugged in but not charging?", answer: "Common causes are a worn battery, a wrong or failing adapter, a loose charging port, or a fault in the charging circuit. Testing with a known-good adapter narrows it down." },
      { question: "Can a laptop charging port be repaired?", answer: "Yes. Many DC jacks are replaceable; some are soldered to the motherboard and need micro-soldering. USB-C ports can also be replaced on most models." },
      { question: "Will I lose my data during laptop repair?", answer: "Most hardware repairs do not touch your data, but back up first if the laptop still starts. Tell the technician if the files are important." }
    ]
  },
  {
    id: "gadget-repair-topic-5",
    title: "TV Has Sound But No Picture? Backlight and Board Faults Explained",
    h1: "TV has sound but no picture: causes and repair options",
    slug: "tv-sound-but-no-picture-repair-nepal",
    cluster: "gadget-repair",
    primaryQuery: "TV sound but no picture Nepal",
    secondaryQueries: ["LED TV repair Itahari", "TV backlight repair Morang", "TV no display fix", "TV repair Sunsari"],
    intent: "Problem-Solving",
    targetAudience: "Households in Itahari, Morang and Sunsari with an LED, LCD or smart TV that plays sound but shows a dark or blank screen.",
    problemSolved: "Shows a simple torch test to tell a backlight fault from a panel or board fault, and explains what each repair involves.",
    parentClusterUrl: "/electronics-repair",
    relatedClusterSlugs: ["almost-anything-electronic-repair"],
    outline: [
      "Check the source and the cable",
      "The torch test for the backlight",
      "Backlight strips and LED drivers",
      "Lines, colours or a cracked panel",
      "Power surges and voltage",
      "How to get an estimate"
    ],
    isPillar: false,
    readTime: "6 min read",
    publishedDate: "2026-12-09",
    seoTitle: "TV Sound But No Picture? Repair Guide Nepal",
    seoDescription: "TV has sound but a black screen? Use the torch test to check the backlight, then learn about LED strip, power board and panel repairs in Itahari and Morang.",
    image: "/images/appliance-board-repair.webp",
    excerpt: "You can hear the news but the screen is black. A two-minute torch test tells you whether it is the backlight, which is often repairable.",
    content: `A TV that plays sound but shows a black screen is a very common fault, especially on LED TVs that are a few years old. The good news is that the most common cause is also one of the more repairable ones.

## Check the source and the cable

Press the input or source button and try another input, such as the TV's own menu or a USB video. If the TV menu appears, the TV is fine and the problem is the set-top box, the cable, or the HDMI port. If even the menu does not appear, continue below.

## The torch test for the backlight

With the TV on and sound playing, darken the room and shine a phone torch closely at the screen, moving it slowly. If you can see a very faint picture or the menu under the torch, the panel is working and the **backlight** has failed.

This is good news. The image is there; only the light behind it is off.

## Backlight strips and LED drivers

LED TVs use strips of small LEDs behind the panel. Over time, one LED fails and the whole strip, or the whole backlight, stops. Sometimes the fault is the LED driver on the power board instead.

A backlight repair involves opening the TV carefully, replacing the failed strips with matching ones, and testing the driver. It needs a clean, dust-free bench and careful handling of the panel layers, so we do not recommend trying it at home.

## Lines, colours or a cracked panel

Vertical or horizontal lines, half the screen dark, or a picture with a cracked pattern usually point to the panel itself or the panel's connections. Panel replacement is often expensive and depends on whether a matching panel is available. We explain honestly when a repair is not worth the cost.

## Power surges and voltage

Storms and voltage fluctuations are a common cause of power board faults in eastern Nepal. A TV that does not turn on at all, clicks repeatedly, or has a standby light that blinks often has a power board fault. A good stabiliser or surge protector helps prevent repeat damage.

## How to get an estimate

Send the brand, screen size, model number from the label on the back, and a short description of the torch test result. Himal Electronics in Sundarharaincha gives an initial estimate on WhatsApp. For larger TVs, we confirm the best way to bring it in. The final price is confirmed after inspection and before paid work begins.`,
    faqs: [
      { question: "Is TV backlight repair worth it?", answer: "Usually yes. When the panel is fine and only the backlight has failed, replacing the LED strips costs far less than a new TV." },
      { question: "How do I know if my TV backlight is broken?", answer: "With sound playing, shine a torch at the screen in a dark room. If you can see a faint image, the backlight has failed and the panel is working." },
      { question: "Can you fix a TV with lines on the screen?", answer: "Lines usually mean a panel or panel-connection fault. It depends on the cause and part availability; the shop will tell you honestly if it is not worth repairing." }
    ]
  },
  {
    id: "gadget-repair-topic-6",
    title: "Electronic Toy Stopped Working? Battery, Switch and Motor Fixes",
    h1: "Electronic toy or RC car not working: simple checks and repairs",
    slug: "electronic-toy-rc-car-repair-nepal",
    cluster: "gadget-repair",
    primaryQuery: "toy repair Nepal",
    secondaryQueries: ["RC car repair Itahari", "kids toy repair Morang", "remote control car not working", "electronic toy battery corrosion"],
    intent: "Problem-Solving",
    targetAudience: "Parents in Itahari, Morang and Sunsari with a battery-powered toy, remote-control car or learning kit that stopped working.",
    problemSolved: "Covers battery corrosion, switches, remote pairing and motor faults, with safe cleaning steps parents can do at home.",
    parentClusterUrl: "/gadget-repair/toy-repair",
    relatedClusterSlugs: ["toy-repair", "almost-anything-electronic-repair"],
    outline: [
      "Fresh batteries, the right way round",
      "Clean corroded battery contacts",
      "Switches and loose wires",
      "Remote-control cars: pairing and range",
      "Motors and gears",
      "Rechargeable toys and safety"
    ],
    isPillar: false,
    readTime: "5 min read",
    publishedDate: "2026-12-09",
    seoTitle: "Electronic Toy or RC Car Not Working? Fixes Nepal",
    seoDescription: "Kids' electronic toy or RC car stopped working? Check batteries, clean corrosion, test switches and motors. Safe tips and toy repair in Itahari and Morang.",
    image: "/images/small-device-cell-repair.webp",
    excerpt: "Most toys stop because of batteries and corroded contacts, not because something big is broken. These checks fix many toys in a few minutes.",
    content: `A favourite toy that stops working can mean a very unhappy child. Before you throw it away, try these checks. Many toys we see at the counter need only a clean contact or a resoldered wire.

## Fresh batteries, the right way round

Use fresh batteries of the correct type, and check each one sits the right way round. A single reversed cell in a set of four is enough to stop a toy. Mixing old and new batteries also shortens running time and can cause leaks.

## Clean corroded battery contacts

Batteries left inside a toy for months can leak. You will see white, green or blue crust on the springs and contacts.

1. Remove the batteries and wear gloves.
2. Dab the crust with a cotton bud dipped in a little white vinegar or lemon juice for alkaline leaks.
3. Wipe dry, then gently scrape the contacts bright with an eraser or fine sandpaper.
4. Let it dry fully before inserting fresh batteries.

Keep the leaked material away from children's hands and eyes, and wash your hands afterwards.

## Switches and loose wires

If the toy works only when you press or shake it, a wire inside has probably come loose from a contact or motor. Small toys use thin wires soldered to the battery springs, and a drop is enough to break them. Resoldering is quick on the bench.

## Remote-control cars: pairing and range

Put fresh batteries in **both** the car and the remote. Many modern RC cars need pairing: switch on the car first, then the remote, and follow the light pattern in the manual. Short range usually means weak batteries or a damaged antenna wire.

## Motors and gears

A motor that hums but does not turn may have a jammed gear, hair wrapped around the axle, or a worn motor. Remove visible hair or threads from the wheels and axles. If the motor gets hot or smells, stop using it.

## Rechargeable toys and safety

Toys with built-in lithium batteries need extra care. Do not charge a toy with a swollen, cracked or very hot battery pack, and use the original charger. A battery replacement must match the voltage and include protection.

If the toy still does not work, send a photo and a short description on WhatsApp. Himal Electronics repairs toys, RC cars and learning kits in Sundarharaincha, and tells you honestly whether a repair is worthwhile before any paid work starts.`,
    faqs: [
      { question: "How do I clean battery corrosion in a toy?", answer: "Remove the batteries, wear gloves, dab the crust with a little vinegar or lemon juice on a cotton bud, wipe dry and polish the contacts. Let it dry before inserting new batteries." },
      { question: "Can you repair remote-control cars?", answer: "Yes. Common repairs include battery contacts, loose wires, switches, motors and charging faults. The shop confirms the price after a look." },
      { question: "Is it safe to charge a toy with a swollen battery?", answer: "No. Stop using it and bring it in. A swollen lithium battery must be replaced, not charged." }
    ]
  }
];
