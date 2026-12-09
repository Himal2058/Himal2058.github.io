import type { BlogPost } from './blogs';

/**
 * Plain-language phone buying and comparison guides based on the questions
 * people search for. General, correct statements only: no benchmarks, no
 * prices and no brand rankings.
 */
const common = {
  intent: 'Informational',
  isPillar: false,
  publishedDate: '2026-12-09',
  cluster: 'mobile-phones',
  parentClusterUrl: '/mobile-phones',
  relatedClusterSlugs: [] as string[]
};

export const buyingGuidePosts: BlogPost[] = [
  {
    ...common,
    id: 'buying-guide-1',
    title: 'iPhone vs Android: Which Should You Buy in Nepal?',
    h1: 'iPhone vs Android: which should you buy?',
    slug: 'iphone-vs-android-which-to-buy-nepal',
    primaryQuery: 'iphone vs android',
    secondaryQueries: ['iphone or android which is better', 'android vs iphone comparison', 'should I buy iphone or android in Nepal'],
    targetAudience: 'Phone buyers in Nepal choosing between an iPhone and an Android phone.',
    problemSolved: 'Compares the two platforms on the things that matter day to day, without pushing either one.',
    outline: ['Short answer', 'Comparison table', 'Choosing by need', 'Buying in Nepal'],
    readTime: '6 min read',
    seoTitle: 'iPhone vs Android: Which to Buy in Nepal?',
    seoDescription: 'A fair comparison of iPhone and Android phones: choice, updates, cameras, repairs and what to check when buying in Nepal.',
    image: '/images/phone-lineup.jpg',
    excerpt: 'Neither is better for everyone. This guide compares them on the things that decide which suits you.',
    content: `**Short answer:** an iPhone suits you if you want a simple, consistent phone with long software support and you are happy inside Apple's ecosystem. An Android phone suits you if you want more choice of price, size and features. Both are good phones.

## Side by side

These are general differences. Individual models vary.

| | iPhone | Android |
| --- | --- | --- |
| Who makes it | Apple only | Many brands |
| Price range | Mostly mid to high | Very low to very high |
| Choice of models | A small number each year | A very wide range |
| Software updates | Usually supported for many years | Depends on the brand and model |
| Customising the phone | More limited | More flexible |
| Charging port | Newer models use USB-C | Mostly USB-C |
| Accessories | Apple and third-party | Wide third-party choice |

## How to choose

- **Budget matters most:** Android has far more choice at lower prices.
- **You want a phone to just work for years:** an iPhone is a safe choice, but check how long your chosen model will be supported.
- **You already own a Mac, an iPad or AirPods:** an iPhone works smoothly with them.
- **You want a specific feature,** such as a big battery, a fast charger or a particular screen: look at the Android models that offer it.
- **You share files or apps with friends or family:** use what they use if that matters to you.

## Buying in Nepal

Whichever you choose, check these before you pay:

1. **Warranty:** ask who covers it and for how long. See our guide to [checking warranty and MDMS registration](/blog/check-phone-warranty-mdms-authenticity-nepal).
2. **Registration:** confirm that the phone is registered with MDMS and has a proper bill.
3. **Condition:** for a used phone, follow our [new vs used phone checklist](/blog/new-vs-used-phone-buyers-checklist-nepal).
4. **Repair:** ask about screen and battery replacement for the model. Costs and parts vary by phone; see [what affects repair cost](/blog/mobile-repair-cost-factors-nepal).

Not sure? Compare models using [important specifications to compare](/blog/important-specifications-compare-buying-phone), or ask us about phones in the shop on [our smartphones page](/mobile-phones).`,
    faqs: [
      { question: 'Is iPhone better than Android?', answer: 'Neither is better for everyone. iPhones offer a simple, consistent experience, while Android offers more choice in price, size and features.' },
      { question: 'Which lasts longer, iPhone or Android?', answer: 'It depends on the model and the brand. Check how long software updates are promised for the exact phone you are considering.' },
      { question: 'Can I switch from Android to iPhone later?', answer: 'Yes. Contacts, photos and many apps can be moved, though some paid apps and data may need extra steps.' },
      { question: 'Are iPhones harder to repair?', answer: 'Repair difficulty and cost depend on the model and the part. Ask about the specific repair you are likely to need before you buy.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-2',
    title: 'AMOLED vs LCD: Which Phone Screen Is Better?',
    h1: 'AMOLED vs LCD phone screens explained',
    slug: 'amoled-vs-lcd-phone-screen-explained',
    primaryQuery: 'amoled vs lcd',
    secondaryQueries: ['amoled or lcd which is better', 'phone screen types explained', 'ips lcd vs amoled'],
    targetAudience: 'Buyers comparing phone screens and owners choosing a replacement screen.',
    problemSolved: 'Explains how the two screen types differ and what that means for use, battery and repair cost.',
    outline: ['Short answer', 'How they work', 'Table', 'Which to pick', 'Repair'],
    readTime: '5 min read',
    seoTitle: 'AMOLED vs LCD Phone Screen: Which Is Better?',
    seoDescription: 'How AMOLED and LCD phone screens differ in colour, blacks, battery and repair cost, and which one to choose.',
    image: '/images/phone-screen-suction-cup-replacement.webp',
    excerpt: 'AMOLED gives deeper blacks, LCD is usually cheaper. Here is what the difference means in daily use.',
    content: `**Short answer:** AMOLED screens usually look richer, with deeper blacks and strong contrast. LCD screens are usually cheaper and can still look very good. Neither type is bad; the quality of the individual screen matters as much as the type.

## How they work

An **LCD** screen has a backlight behind the pixels. The pixels filter that light to make the picture. An **AMOLED** screen has pixels that make their own light, so a black pixel can switch off completely.

## Side by side

| | AMOLED | LCD |
| --- | --- | --- |
| Blacks | Very deep | Backlight can make blacks look grey |
| Contrast | Usually strong | Good on better panels |
| Phone thickness | Can be thinner | Backlight layer adds some thickness |
| Cost | Usually more | Usually less |
| Battery with dark themes | Can save power | Little difference |
| Long-term wear | Static images can leave marks on some panels | Not an issue |

## Which to pick

- **You watch video or use dark mode a lot:** AMOLED shows the benefit most.
- **You want a low price:** a good LCD is a sensible choice.
- **You use the phone outdoors in bright sun:** check the screen's peak brightness rather than the type.
- **Refresh rate matters too.** See our guide to [60, 90 and 120 Hz screens](/blog/phone-refresh-rate-60-90-120hz-explained).

## If the screen breaks

Replacement cost depends on the screen type and the model. AMOLED panels generally cost more to replace than LCD panels, and the grade you choose (original, good aftermarket or basic) changes both the price and the result. Read our guides on [original vs aftermarket screens](/blog/original-vs-aftermarket-phone-screen-nepal) and [screen repair cost](/blog/phone-screen-repair-cost-nepal), or see our [screen replacement service](/mobile-repair/screen-replacement).`,
    faqs: [
      { question: 'Is AMOLED better than LCD?', answer: 'AMOLED usually has deeper blacks and stronger contrast. A good LCD is still a fine screen, and it is usually cheaper.' },
      { question: 'Does AMOLED use less battery?', answer: 'It can, especially with dark themes and dark content, because black pixels switch off. Differences depend on how you use the phone.' },
      { question: 'Does AMOLED cost more to replace?', answer: 'Generally yes, though the price depends on the model and the screen grade. We confirm the exact price after seeing the phone.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-3',
    title: '60Hz, 90Hz or 120Hz: Does Refresh Rate Matter?',
    h1: '60Hz, 90Hz and 120Hz phone screens: does refresh rate matter?',
    slug: 'phone-refresh-rate-60-90-120hz-explained',
    primaryQuery: '90hz vs 120hz phone',
    secondaryQueries: ['what is refresh rate in phone', '60hz vs 120hz', 'is 90hz good enough'],
    targetAudience: 'Phone buyers comparing screen specifications.',
    problemSolved: 'Explains refresh rate in plain terms, what it changes and what it costs in battery.',
    outline: ['Short answer', 'What refresh rate is', 'What you notice', 'Battery', 'Which to choose'],
    readTime: '4 min read',
    seoTitle: '60Hz vs 90Hz vs 120Hz: Does Refresh Rate Matter?',
    seoDescription: 'What phone refresh rate means, what 60, 90 and 120Hz screens feel like, and how they affect battery life.',
    image: '/images/phone-lineup.jpg',
    excerpt: 'A higher refresh rate makes scrolling smoother. It also uses more power, so it is a trade-off.',
    content: `**Short answer:** refresh rate is how many times per second the screen updates. A higher number feels smoother when you scroll and swipe. 90Hz is a clear step up from 60Hz for many people, and 120Hz is smoother again, but the gain gets smaller each time and it costs some battery.

## What refresh rate is

A 60Hz screen redraws the picture 60 times each second. A 90Hz screen redraws it 90 times, and a 120Hz screen 120 times. More redraws make movement on screen, such as scrolling a page, look smoother and respond a little faster to touch.

## What you notice

- **Scrolling and swiping:** the clearest difference.
- **Games:** smoother only if the game itself can run at the higher rate.
- **Video:** most video is made at far lower frame rates, so you gain little.
- **Reading and messaging:** little difference.

## Battery

A higher refresh rate uses more power. Many phones can lower the rate automatically when nothing is moving, which reduces the cost. Many phones also let you pick the rate in settings, so you can choose smoothness or battery life. See [what battery capacity means in hours](/blog/how-many-hours-5000-6000-6500-mah-battery-last).

## Which to choose

- **Tight budget:** 60Hz is fine; spend on battery, storage or camera instead.
- **You scroll a lot and want it smooth:** 90Hz or 120Hz is worth having.
- **Compare the whole screen,** not just Hz: see [AMOLED vs LCD](/blog/amoled-vs-lcd-phone-screen-explained) and our list of [important specifications to compare](/blog/important-specifications-compare-buying-phone).

Browse phones in the shop on our [smartphones page](/mobile-phones).`,
    faqs: [
      { question: 'What is refresh rate?', answer: 'How many times per second the screen updates. Higher numbers look smoother.' },
      { question: 'Is 90Hz good enough?', answer: 'For many people yes. 90Hz is clearly smoother than 60Hz, and the step to 120Hz is smaller.' },
      { question: 'Does a higher refresh rate drain the battery faster?', answer: 'It uses more power. Many phones lower the rate when the screen is still, and let you choose the rate in settings.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-4',
    title: 'IP67 and IP68: What Water Resistance Really Means',
    h1: 'IP67 and IP68 water resistance: what it really means',
    slug: 'phone-ip-rating-water-resistance-explained',
    cluster: 'mobile-repair',
    parentClusterUrl: '/mobile-repair/water-damage',
    primaryQuery: 'ip68 meaning phone',
    secondaryQueries: ['is ip67 waterproof', 'ip rating explained', 'ip67 vs ip68'],
    targetAudience: 'Buyers and owners who want to know how far a water-resistant phone can be trusted.',
    problemSolved: 'Explains IP ratings and the limits of water resistance, and what to do if a phone gets wet.',
    outline: ['Short answer', 'Reading the number', 'Limits', 'If it gets wet'],
    readTime: '5 min read',
    seoTitle: 'IP67 vs IP68: What Phone Water Resistance Means',
    seoDescription: 'What IP67 and IP68 mean, why water resistant is not waterproof, and what to do if your phone gets wet.',
    image: '/images/phone-board-magnifier-inspection.webp',
    excerpt: 'An IP rating is a lab test, not a promise. Know the limits before you rely on it.',
    content: `**Short answer:** IP67 and IP68 mean a phone passed lab tests for dust and for being under water. They do not mean waterproof for ever. Water resistance can weaken as the phone ages or after repairs, and warranty usually does not cover liquid damage.

## Reading the number

IP stands for Ingress Protection. The first digit is protection from dust and the second is protection from water.

- **6** in the first position means dust-tight.
- **7** in the second position means the phone survived being placed in water to a stated depth for a stated time.
- **8** means a higher level, with the depth and time set by the maker.

The exact depth and time differ between brands, so read the maker's own figures for your model.

## Limits to know

- The tests use **fresh water in a lab.** Salt water, soapy water, hot water, tea and chemicals are different.
- **Seals age.** Knocks, drops, heat and time can weaken the seals.
- **Repairs matter.** A phone that has been opened may no longer keep its original sealing unless the seal is replaced properly.
- **Warranty:** liquid damage is commonly excluded, even on water-resistant phones. Check your warranty terms.
- **Charging while wet** is unsafe and can damage the port and board.

## If your phone gets wet

1. Switch it off if it is still on, and do not charge it.
2. Do not use rice. Do not use a hair dryer.
3. Wipe the outside and remove the case, SIM and card.
4. Bring it to a workshop as soon as you can, because corrosion starts quickly.

Read our guide on [what to do when a phone falls in water](/blog/phone-fell-in-water-what-to-do-nepal) and our [water damage repair page](/mobile-repair/water-damage).`,
    faqs: [
      { question: 'Is IP68 waterproof?', answer: 'No. It means the phone passed lab tests under set conditions. It is water resistant, not waterproof for ever.' },
      { question: 'What is the difference between IP67 and IP68?', answer: 'Both are dust-tight. IP68 is a higher water rating, with the exact depth and time set by the maker.' },
      { question: 'Does warranty cover water damage on an IP68 phone?', answer: 'Often not. Liquid damage is commonly excluded, so check your warranty terms.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-5',
    title: 'Fast Charging Explained: Watts, Heat and Battery Health',
    h1: 'Fast charging explained: watts, heat and battery health',
    slug: 'fast-charging-watts-heat-battery-health-explained',
    primaryQuery: 'does fast charging damage battery',
    secondaryQueries: ['how many watts for fast charging', '33w vs 65w charger', 'fast charging explained'],
    targetAudience: 'Phone owners and buyers wondering what fast charging means and whether it harms the battery.',
    problemSolved: 'Explains watts, what limits charging speed and the habits that protect a battery.',
    outline: ['Short answer', 'What watts are', 'What limits speed', 'Battery health', 'Good habits'],
    readTime: '5 min read',
    seoTitle: 'Fast Charging Explained: Watts and Battery Health',
    seoDescription: 'What watts mean for phone charging, why the charger, cable and phone must all match, and whether fast charging damages the battery.',
    image: '/images/multimeter-power-board-testing.webp',
    excerpt: 'More watts charge faster only if the whole chain supports it. Heat is what really wears a battery.',
    content: `**Short answer:** fast charging is generally safe when you use a good charger and cable. Heat is what wears a battery down, not speed on its own. The phone decides how much power it accepts, so a bigger charger does not charge a phone faster than it can take.

## What watts are

Watts measure power: volts multiplied by amps. A higher-watt charger can deliver more power per second, which can fill the battery faster. See our guide on [choosing a charging adapter](/blog/how-to-select-right-charging-adapter).

## What limits the speed

Three things must all support the speed you want:

1. **The charger** must be able to deliver it.
2. **The cable** must carry it. A thin or poor cable can hold the speed back. See [USB-C cable types and compatibility](/blog/usbc-cable-types-fast-charging-compatibility).
3. **The phone** must accept it. The phone controls how much it draws, and it slows down as the battery fills.

Charging protocols also matter. Our guide on [fast charging protocols](/blog/fast-charging-protocols-power-bank-buyers) explains why two fast chargers may not match.

## Battery health

A battery wears with age, charge cycles and heat. Fast charging produces more heat, so it can add wear if the phone gets hot, but phones manage this by slowing charging when they warm up. Over a year or two, every battery loses capacity. When it has, a [battery replacement](/mobile-repair/battery-replacement) restores most of the original life.

## Good habits

- Use a charger and cable from a trusted maker.
- Do not charge on a bed or under a pillow, and take the case off if the phone gets hot.
- Avoid leaving the phone in the sun or a hot car.
- Do not use a cracked or swollen battery. See [swollen battery warning signs](/blog/swollen-phone-battery-warning-signs-nepal).
- If charging is slow or the phone only charges at an angle, the port may be worn: read the [signs of a damaged charging port](/blog/signs-phone-charging-port-damaged).`,
    faqs: [
      { question: 'Does fast charging damage the battery?', answer: 'Not by itself. Heat wears batteries, and phones slow charging when they warm up. Use a good charger and cable and avoid heat.' },
      { question: 'Will a higher-watt charger charge my phone faster?', answer: 'Only up to the speed your phone supports. The phone limits how much power it accepts.' },
      { question: 'Why is my phone charging slowly?', answer: 'Check the charger, the cable and the port. A worn cable or a dirty or damaged port are common causes.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-6',
    title: 'Phone Processor Explained: Does the Chip Really Matter?',
    h1: 'Phone processor explained: does the chip really matter?',
    slug: 'phone-processor-chipset-explained-nepal',
    primaryQuery: 'which processor is best for phone',
    secondaryQueries: ['snapdragon vs mediatek', 'what is a chipset in a phone', 'phone processor for gaming'],
    targetAudience: 'Phone buyers comparing chipsets and wondering how much they matter.',
    problemSolved: 'Explains what the processor does, what it affects and how to compare phones without trusting a single number.',
    outline: ['Short answer', 'What it does', 'What to compare', 'Mistakes to avoid'],
    readTime: '5 min read',
    seoTitle: 'Phone Processor Explained: Does the Chip Matter?',
    seoDescription: 'What a phone processor (chipset) does, what it affects such as speed, gaming and heat, and how to compare phones sensibly.',
    image: '/images/pc-board-teardown.webp',
    excerpt: 'The processor affects speed, gaming and heat, but it is only one part of a good phone.',
    content: `**Short answer:** the processor, or chipset, is the phone's brain. It affects how fast apps open, how well games run and how warm the phone gets. For everyday use, most current mid-range chips are fast enough, so battery, screen, storage and camera often matter more.

## What it does

The chipset contains the main processor, the graphics processor and parts for the camera, the modem and artificial intelligence features. A newer or higher-tier chip usually runs the phone faster and more efficiently, which helps battery life and heat.

## What to compare

- **Your use:** social media, calls and video need little. Heavy gaming and editing need more.
- **Memory and storage:** the chip works together with RAM and storage. See our [RAM and storage guide](/blog/smartphone-ram-storage-guide).
- **Heat and battery:** a good chip in a poorly cooled phone can still slow down when it gets hot.
- **Software support:** check how long the maker will update the phone.
- **Real reviews of the exact model,** not just the name of the chip.

## Mistakes to avoid

1. **Judging by one score.** Test scores do not show how a phone feels over time.
2. **Judging by core count.** More cores do not always mean faster.
3. **Ignoring the rest of the phone.** See [important specifications to compare](/blog/important-specifications-compare-buying-phone).

Browse phones on our [smartphones page](/mobile-phones).`,
    faqs: [
      { question: 'What is a chipset?', answer: 'The main chip in a phone. It holds the processor, graphics, camera and modem parts and decides much of the speed and efficiency.' },
      { question: 'Is a faster processor always better?', answer: 'Not always. For everyday use most current chips are fast enough, and battery, screen and camera may matter more.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-7',
    title: '4G vs 5G Phones: Do You Need 5G?',
    h1: '4G vs 5G phones: do you need 5G?',
    slug: '4g-vs-5g-phone-do-you-need-5g-nepal',
    primaryQuery: '4g vs 5g phone',
    secondaryQueries: ['is 5g phone worth it', 'do I need a 5g phone', '5g phone in Nepal'],
    targetAudience: 'Phone buyers deciding whether a 5G phone is worth choosing.',
    problemSolved: 'Explains the difference and the questions to ask before paying extra for 5G.',
    outline: ['Short answer', 'Difference', 'Questions to ask', 'Decision'],
    readTime: '4 min read',
    seoTitle: '4G vs 5G Phone: Do You Need 5G?',
    seoDescription: 'What 5G adds over 4G, why coverage and your network plan matter, and how to decide if a 5G phone is worth it.',
    image: '/images/phone-lineup.jpg',
    excerpt: 'A 5G phone only helps where 5G service exists and your plan supports it.',
    content: `**Short answer:** 5G can give faster mobile data and a smoother connection in a busy place, but only if your area has 5G service and your SIM and plan support it. A 5G phone can also stay useful for longer as networks grow. If you are not sure, ask your network provider before paying extra.

## The difference

4G and 5G are generations of mobile networks. 5G is built for faster data and for handling more devices at once. A 5G phone also works on 4G, so you do not lose anything by choosing it.

## Questions to ask

1. **Does my area have 5G service today?** Ask your network provider, since coverage changes over time.
2. **Does my SIM and plan support it?**
3. **Does the phone support the 5G bands used where I live?** Check the specifications.
4. **What does 5G cost me?** A 5G phone may cost more, and it can use more battery on 5G.
5. **How long will I keep the phone?** The longer you keep it, the more 5G may matter.

## Decision

- **No 5G service where you live and a tight budget:** a good 4G phone is sensible.
- **You keep phones for several years:** a 5G phone may be a safer choice.

Compare more features in our guide to [important specifications](/blog/important-specifications-compare-buying-phone), and see [budget phone features](/blog/what-to-consider-budget-smartphone-nepal).`,
    faqs: [
      { question: 'Does a 5G phone work on 4G?', answer: 'Yes. A 5G phone also connects to 4G networks.' },
      { question: 'Do I need 5G?', answer: 'Only if 5G service is available where you use the phone and your plan supports it. Ask your network provider.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-8',
    title: 'Laptop Buying Guide: RAM, SSD and Processor Explained',
    h1: 'Laptop buying guide: RAM, SSD and processor explained',
    slug: 'laptop-buying-guide-ram-ssd-processor-nepal',
    cluster: 'gadget-repair',
    parentClusterUrl: '/computer-robotics-services',
    primaryQuery: 'laptop buying guide',
    secondaryQueries: ['how much ram do i need in a laptop', 'ssd vs hdd laptop', 'which laptop to buy for students'],
    targetAudience: 'Students and families buying a new or used laptop.',
    problemSolved: 'Explains the parts that decide how a laptop feels and what to check before buying.',
    outline: ['Short answer', 'RAM', 'Storage', 'Processor', 'Used laptop checks'],
    readTime: '6 min read',
    seoTitle: 'Laptop Buying Guide: RAM, SSD and Processor Explained',
    seoDescription: 'How to choose a laptop: how much RAM and what kind of storage you need, how the processor matters and what to check on a used laptop.',
    image: '/images/laptop-motherboard-repair.webp',
    excerpt: 'An SSD, enough RAM and a healthy battery matter more for daily speed than any brand name.',
    content: `**Short answer:** for most students and office work, look for a laptop with an SSD (not a hard disk only), enough RAM for your use, a recent mid-range processor and a battery that still holds a charge. These matter more for daily speed than the brand name.

## RAM

RAM is the memory the laptop uses for open programs. Too little makes it slow when you open many tabs or apps.

- **Light use** (browsing, documents, video calls): a modest amount can work.
- **Study, many tabs, light editing:** more RAM helps.
- **Design, video editing, programming:** get more, and check that RAM can be upgraded.

## Storage

- **SSD:** much faster to start up and open files than a hard disk. It is the single biggest speed upgrade for an older laptop.
- **Hard disk (HDD):** cheaper for large storage, slower.
- Some laptops have both. Choose by how much you store and how fast you need it.

## Processor

A newer, mid-range processor handles everyday work well. Higher models help with heavy tasks and often use more battery and make more heat. Compare the exact model, not just the family name.

## Battery, screen and keyboard

Check real battery life, a bright enough screen and a comfortable keyboard. A weak battery or a damaged hinge is costly to fix.

## Buying a used laptop

1. Test the screen for lines, dead spots and a weak backlight.
2. Check the keyboard and trackpad.
3. Check the battery and charging.
4. Look at the hinges, ports and fan noise.
5. Ask for the bill and the seller's warranty.

If a laptop you own is slow, it may only need cleaning or an SSD: read [laptop slow or overheating](/blog/laptop-slow-or-overheating-causes-fixes-nepal) and [laptop not charging or turning on](/blog/laptop-not-charging-or-turning-on-nepal). See our [laptop and PC help](/computer-robotics-services).`,
    faqs: [
      { question: 'Is an SSD better than a hard disk?', answer: 'For speed, yes. An SSD starts the laptop and opens files much faster. Hard disks are cheaper for large storage.' },
      { question: 'How much RAM do I need?', answer: 'It depends on your use. Light work needs less, while study with many tabs, editing or programming benefits from more.' },
      { question: 'Can a slow laptop be made faster?', answer: 'Often. Cleaning, an SSD and more RAM can help, if the laptop supports them.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-9',
    title: 'LED vs OLED vs QLED TV: What the Names Mean',
    h1: 'LED vs OLED vs QLED TV: what the names mean',
    slug: 'led-vs-oled-vs-qled-tv-buying-guide-nepal',
    cluster: 'gadget-repair',
    parentClusterUrl: '/electronics-repair',
    primaryQuery: 'led vs oled vs qled',
    secondaryQueries: ['which tv to buy', 'smart tv buying guide', '4k vs full hd tv'],
    targetAudience: 'Families choosing a TV.',
    problemSolved: 'Explains TV panel names and what to check beyond them.',
    outline: ['Short answer', 'Panel types', 'Size and resolution', 'Check before buying'],
    readTime: '5 min read',
    seoTitle: 'LED vs OLED vs QLED TV: What the Names Mean',
    seoDescription: 'What LED, OLED and QLED TVs are, how resolution and size matter, and what to check before you buy a TV.',
    image: '/images/screen-repair.webp',
    excerpt: 'The panel name is only part of the picture. Size, room and warranty matter as much.',
    content: `**Short answer:** LED TVs use a backlight and are the most common and affordable. OLED TVs make their own light per pixel, giving very deep blacks. QLED is an LED TV with an added layer for colour. The right TV depends on your room, your distance and your budget.

## Panel types

| | LED (LCD) | QLED | OLED |
| --- | --- | --- | --- |
| Light source | Backlight | Backlight with colour layer | Each pixel makes light |
| Blacks | Good | Good | Very deep |
| Brightness in a bright room | Good | Often strong | Varies by model |
| Cost | Usually lowest | Middle | Usually highest |

## Size and resolution

- **Choose size by viewing distance.** A bigger TV in a small room can be tiring to watch.
- **Resolution:** Full HD is fine for smaller screens. 4K helps on larger ones when you have 4K content.
- **Smart features:** check the apps and Wi-Fi you need, and how long the maker updates the software.

## Check before buying

1. **Look at the TV running,** not only the demo video, if you can.
2. **Check the ports:** HDMI, USB and any audio output you need.
3. **Check the warranty,** what it covers and who services it.
4. **Plan for the stand or wall mount.**

If a TV has sound but no picture, or the picture is dark, read [TV sound but no picture](/blog/tv-sound-but-no-picture-repair-nepal) and [no picture and backlight faults](/blog/tv-no-picture-backlight-fault-nepal), or see our [electronics repair](/electronics-repair).`,
    faqs: [
      { question: 'Is OLED better than LED?', answer: 'OLED has deeper blacks and strong contrast, and usually costs more. A good LED TV is a fine choice for many rooms and budgets.' },
      { question: 'What is QLED?', answer: 'An LED TV with an added layer for colour. It still uses a backlight.' },
      { question: 'Do I need a 4K TV?', answer: 'Not always. 4K is more useful on larger screens when you watch 4K content.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-10',
    title: 'Smartwatch Buying Guide: What to Check Before You Buy',
    h1: 'Smartwatch buying guide: what to check before you buy',
    slug: 'smartwatch-buying-guide-what-to-check-nepal',
    cluster: 'gadgets-accessories',
    parentClusterUrl: '/gadgets-accessories',
    primaryQuery: 'smartwatch buying guide',
    secondaryQueries: ['which smartwatch to buy', 'smartwatch battery life', 'is smartwatch worth it'],
    targetAudience: 'Buyers choosing a first smartwatch or fitness band.',
    problemSolved: 'Lists what matters in a smartwatch and the claims to treat with care.',
    outline: ['Short answer', 'What to check', 'Health claims', 'Care'],
    readTime: '4 min read',
    seoTitle: 'Smartwatch Buying Guide: What to Check Before You Buy',
    seoDescription: 'What to check when buying a smartwatch: phone compatibility, battery life, screen, water resistance and how to treat health readings.',
    image: '/images/smartwatch-product.webp',
    excerpt: 'Check phone compatibility, battery life and the app before you look at the extras.',
    content: `**Short answer:** pick a smartwatch that works with your phone, lasts as long as you need on a charge and has an app you will actually use. Treat health readings as rough guides, not medical results.

## What to check

- **Phone compatibility:** check that it works with your phone, Android or iPhone, and with the features you want.
- **Battery life:** claimed days of battery life depend on screen brightness and features. Look at real user reviews.
- **Screen:** brightness outdoors and a screen that is not easily scratched.
- **Charging:** note the charger type, since some are proprietary and hard to replace.
- **Water resistance:** see our guide to [IP ratings](/blog/phone-ip-rating-water-resistance-explained). Swimming and hot showers are different from rain.
- **Strap and fit:** a comfortable strap you can replace.
- **App and updates:** a clear app and a maker that supports it.

## Health readings

Heart rate, sleep and step counts are useful trends. They are not medical devices unless the maker says so. Speak to a doctor about health concerns.

## Care and faults

Keep the charger contacts clean and dry. If it will not charge or the battery drains fast, see [smartwatch not charging](/blog/smartwatch-not-charging-battery-repair-nepal). Browse [gadgets and accessories](/gadgets-accessories).`,
    faqs: [
      { question: 'Does a smartwatch work with any phone?', answer: 'Not always. Check that the watch and its app support your phone and its software version.' },
      { question: 'Are smartwatch health readings accurate?', answer: 'They are useful for trends but are not medical-grade unless stated. See a doctor for health concerns.' }
    ]
  },
  {
    ...common,
    id: 'buying-guide-11',
    title: 'TWS Earbuds vs Neckband vs Headphones: Which Suits You?',
    h1: 'TWS earbuds vs neckband vs headphones: which suits you?',
    slug: 'tws-earbuds-vs-neckband-vs-headphones-nepal',
    cluster: 'gadgets-accessories',
    parentClusterUrl: '/gadgets-accessories',
    primaryQuery: 'earbuds vs neckband',
    secondaryQueries: ['tws earbuds vs headphones', 'what is anc earbuds', 'which earphones to buy'],
    targetAudience: 'Buyers choosing between earbuds, neckbands and headphones.',
    problemSolved: 'Compares the three on battery, comfort and loss risk, and explains noise cancelling.',
    outline: ['Short answer', 'Table', 'Noise cancelling', 'Care'],
    readTime: '4 min read',
    seoTitle: 'TWS Earbuds vs Neckband vs Headphones: Which Suits You?',
    seoDescription: 'How wireless earbuds, neckbands and headphones compare on battery, comfort, loss risk and sound, and what ANC means.',
    image: '/images/headphones-over-ear.webp',
    excerpt: 'Earbuds are small, neckbands last longer and headphones are the most comfortable for long sessions.',
    content: `**Short answer:** true wireless (TWS) earbuds are the most compact, neckbands usually last longer and are harder to lose, and headphones suit long listening best. Pick by how you listen.

## Side by side

| | TWS earbuds | Neckband | Over-ear headphones |
| --- | --- | --- | --- |
| Size | Smallest | Medium | Largest |
| Battery | Short per charge, charging case | Often longer | Often long |
| Easy to lose | Yes, small | Less likely | Less likely |
| Comfort for hours | Varies by fit | Neck weight | Often best |
| Carry | Pocket | Pocket or bag | Bag |

## Noise cancelling

ANC uses microphones to reduce steady noise such as a fan or a road. It helps less with sudden sounds and can use more battery. Good fit also blocks noise.

## What to check

Fit, battery life, microphone quality for calls, Bluetooth range and the warranty. See also [how to choose earbuds](/blog/how-to-choose-earbuds-everyday-use) and [wired vs wireless earphones](/blog/wired-vs-wireless-earphones-considerations).

If one side stops working, read [earbuds with one side not working](/blog/earbuds-one-side-not-working-fix-nepal). Browse [gadgets and accessories](/gadgets-accessories).`,
    faqs: [
      { question: 'What does ANC mean?', answer: 'Active noise cancelling. It reduces steady background noise using microphones.' },
      { question: 'Which lasts longer, earbuds or a neckband?', answer: 'Neckbands often have bigger batteries, but check the specifications for the exact model.' }
    ]
  }
];
