export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: 'mobile-phones' | 'gadgets-accessories' | 'smart-home' | 'power-banks';
  subcategory: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  warranty: string;
  image: string;
  specs: Record<string, string>;
  highlights: string[];
  compatibility?: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const products: Product[] = [
  // Mobile Phones
  {
    id: "phone-1",
    name: "Redmi Note 13 (8GB / 256GB)",
    slug: "redmi-note-13-8gb-256gb",
    brand: "Xiaomi / Redmi",
    category: "mobile-phones",
    subcategory: "android",
    price: 26999,
    originalPrice: 28999,
    inStock: true,
    warranty: "1 Year Official Brand Warranty (MDMS Registered)",
    image: "/images/redmi-note-13.jpg",
    specs: {
      "Display": "6.67\" FHD+ AMOLED, 120Hz Refresh Rate",
      "Processor": "MediaTek Dimensity 6080 / Snapdragon 685",
      "Camera": "108MP Triple Camera",
      "Battery": "5000mAh with 33W Fast Charger In-Box",
      "Storage/RAM": "8GB RAM (+8GB Virtual) / 256GB UFS 2.2",
      "Network": "Dual SIM 4G LTE, VoLTE Nepal Supported"
    },
    highlights: [
      "120Hz AMOLED display",
      "108MP main camera",
      "5000mAh battery with 33W fast charging",
      "Official Nepal MDMS registered unit"
    ],
    compatibility: "All Nepal Telecom (NTC, Ncell, Smart Cell) 4G networks",
    description: "The Redmi Note 13 has an AMOLED screen, a 108MP camera, and a 5000mAh battery with 33W charging. A good pick for students and daily commuters in Sunsari and Morang.",
    seoTitle: "Redmi Note 13 8GB/256GB Price in Itahari Nepal",
    seoDescription: "Buy Redmi Note 13 (8GB/256GB) in Itahari with 1-year warranty and free local delivery across Sunsari and Morang."
  },
  {
    id: "phone-2",
    name: "Samsung Galaxy A15 5G (6GB / 128GB)",
    slug: "samsung-galaxy-a15-5g",
    brand: "Samsung",
    category: "mobile-phones",
    subcategory: "android",
    price: 27999,
    originalPrice: 29999,
    inStock: true,
    warranty: "1 Year Official Samsung Nepal Warranty + 1 Time Screen Care Option",
    image: "/images/samsung-galaxy-a15.jpg",
    specs: {
      "Display": "6.5\" Super AMOLED, 90Hz",
      "Processor": "MediaTek Dimensity 6100+",
      "Camera": "50MP Main + 5MP Ultra-Wide + 2MP Macro",
      "Battery": "5000mAh with 25W Fast Charging",
      "OS": "One UI 6.0"
    },
    highlights: [
      "Super AMOLED display",
      "5G connectivity",
      "Samsung Knox security and OS updates",
      "50MP triple camera"
    ],
    compatibility: "Universal 4G/5G SIM support in Nepal",
    description: "Samsung Galaxy A15 5G with a Super AMOLED display, Knox security, and OS updates.",
    seoTitle: "Samsung Galaxy A15 5G Price in Nepal (Itahari)",
    seoDescription: "Get the Samsung Galaxy A15 5G in Itahari with official Samsung Nepal warranty and store pickup."
  },
  {
    id: "phone-3",
    name: "Apple iPhone 15 (128GB - Official MDMS)",
    slug: "apple-iphone-15-128gb",
    brand: "Apple",
    category: "mobile-phones",
    subcategory: "iphone",
    price: 139999,
    originalPrice: 147000,
    inStock: true,
    warranty: "1 Year Apple International & Nepal Authorized Warranty",
    image: "/images/iphone-15.jpg",
    specs: {
      "Display": "6.1\" Super Retina XDR with Dynamic Island",
      "Chipset": "A16 Bionic with 5-core GPU",
      "Port": "Universal USB-C Port",
      "Camera": "48MP Main with 2x Telephoto + 12MP Ultra-Wide",
      "Safety": "Crash Detection & Emergency SOS"
    },
    highlights: [
      "Dynamic Island for alerts",
      "48MP main camera with 2x telephoto",
      "USB-C charging",
      "Color-infused glass and aluminum"
    ],
    compatibility: "Official factory unlocked; full MDMS registered for Nepal",
    description: "iPhone 15 with Dynamic Island, a 48MP main camera, USB-C charging, and the A16 chip.",
    seoTitle: "Buy Apple iPhone 15 128GB in Itahari, Nepal",
    seoDescription: "Official Apple iPhone 15 near Itahari, Nepal. Genuine MDMS unit with VAT bill and authorized warranty."
  },

  // Gadgets & Accessories
  {
    id: "gadget-1",
    name: "Havit / Ultima TWS Active Noise Cancelling Earbuds",
    slug: "anc-wireless-earbuds-pro",
    brand: "Ultima Lifestyle",
    category: "gadgets-accessories",
    subcategory: "earbuds-headphones",
    price: 3499,
    originalPrice: 4299,
    inStock: true,
    warranty: "6 Months Brand Replacement Warranty",
    image: "/images/products.jpg",
    specs: {
      "Bluetooth": "v5.3 with Instant Auto-Pairing",
      "ANC": "Up to 30dB Active Noise Cancellation + ENC",
      "Playtime": "Up to 36 Hours with Charging Case",
      "Charging": "Type-C Fast Charge",
      "Water Resistance": "IPX5 Sweat & Splash Proof"
    },
    highlights: [
      "Active noise cancellation cuts bus and traffic noise",
      "Clear call microphones",
      "Gaming mode with low audio delay",
      "Compact fit for long wear"
    ],
    compatibility: "Works with Android, iPhone, laptops, and Bluetooth TVs",
    description: "Wireless earbuds with active noise cancellation, clear call microphones, and up to 36 hours of playtime with the case.",
    seoTitle: "ANC Earbuds Under 4000 NPR in Itahari",
    seoDescription: "ANC wireless earbuds in Itahari with clear call audio, low latency, and 6-month warranty."
  },
  {
    id: "gadget-2",
    name: "65W GaN Fast Dual-Port Wall Charger (Type-C + USB-A)",
    slug: "65w-gan-fast-wall-charger",
    brand: "Baseus / LDNIO",
    category: "gadgets-accessories",
    subcategory: "chargers-cables",
    price: 2899,
    originalPrice: 3500,
    inStock: true,
    warranty: "1 Year Replacement Warranty",
    image: "/images/shop-gadgets-display.webp",
    specs: {
      "Technology": "Gallium Nitride (GaN)",
      "Total Output": "65W Max (PD 3.0, QC 4.0+, PPS)",
      "Ports": "1x USB-C (65W) + 1x USB-A (18W)",
      "Protection": "Over-voltage, surge, overheating, and short-circuit protection",
      "Input": "AC 100-240V, 50/60Hz"
    },
    highlights: [
      "Charges laptops and phones at top speed",
      "GaN keeps it compact and cool",
      "Works with Samsung 25W/45W and iPhone 20W/27W",
      "Temperature monitoring protects battery life"
    ],
    compatibility: "Smartphones, tablets, power banks, and USB-C chargeable laptops",
    description: "Compact 65W GaN wall charger that fast-charges laptops, smartphones and tablets from one outlet, with surge protection.",
    seoTitle: "65W GaN Fast Charger Price in Nepal (Itahari)",
    seoDescription: "Buy a compact 65W GaN fast charger in Itahari. Charge your laptop and phone from one outlet with 1-year warranty."
  },
  {
    id: "gadget-3",
    name: "Rugged Braided 100W USB-C to USB-C Fast Charging Cable (2M)",
    slug: "100w-braided-usbc-cable-2m",
    brand: "Baseus / Remax",
    category: "gadgets-accessories",
    subcategory: "chargers-cables",
    price: 850,
    originalPrice: 1200,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/shop-gadgets-display.webp",
    specs: {
      "Wattage": "100W Power Delivery (20V / 5A) E-Marker Smart Chip",
      "Length": "2.0 Meters",
      "Material": "High-density nylon braided exterior with zinc alloy connectors",
      "Data Transfer": "480 Mbps",
      "Bend Lifespan": "Tested for 20,000+ bends"
    },
    highlights: [
      "E-Marker chip negotiates safe charging current",
      "Reinforced joints resist fraying",
      "2-metre reach for bed, sofa or desk",
      "Charges laptops and phones at full speed"
    ],
    compatibility: "All USB-C phones, MacBook, iPad, power banks, and tablets",
    description: "Durable 100W braided USB-C cable with an E-Marker chip for safe fast charging of laptops and phones.",
    seoTitle: "100W Type-C Fast Charging Cable in Nepal (Itahari)",
    seoDescription: "Durable 100W braided USB-C cable in Itahari for laptops and smartphones."
  },
  {
    id: "gadget-4",
    name: "Bluetooth Calling Smartwatch with AMOLED Display",
    slug: "bluetooth-calling-amoled-smartwatch",
    brand: "Ultima / Fire-Boltt",
    category: "gadgets-accessories",
    subcategory: "smartwatches",
    price: 4499,
    originalPrice: 5999,
    inStock: true,
    warranty: "1 Year Brand Warranty",
    image: "/images/smartwatch-round.webp",
    specs: {
      "Display": "1.43\" Ultra AMOLED, 466x466, Always-On Display",
      "Calling": "Bluetooth Calling with speaker and mic",
      "Health Tracking": "24/7 Heart Rate, SpO2 Blood Oxygen, Sleep Analysis",
      "Sports Modes": "100+ Sports & Fitness modes",
      "Battery Life": "Up to 7 days normal use",
      "Rating": "IP68 Water and Dust Resistance"
    },
    highlights: [
      "Take calls from your wrist",
      "Always-on AMOLED screen",
      "Heart rate, blood oxygen and sleep tracking",
      "Metal casing with silicone strap"
    ],
    compatibility: "Android 5.0+ and iOS 10.0+ devices",
    description: "Bluetooth calling smartwatch with an AMOLED screen, health tracking, and up to 7 days of battery.",
    seoTitle: "Calling Smartwatch Price in Nepal (Itahari)",
    seoDescription: "Bluetooth calling smartwatches with AMOLED display in Itahari. 1-year warranty and verified specs."
  },
  {
    id: "gadget-5",
    name: "Rugged Outdoor 16W Bluetooth Speaker (Waterproof)",
    slug: "outdoor-16w-waterproof-bluetooth-speaker",
    brand: "Tribit / Zealot",
    category: "gadgets-accessories",
    subcategory: "bluetooth-speakers",
    price: 3899,
    originalPrice: 4800,
    inStock: true,
    warranty: "1 Year Official Warranty",
    image: "/images/jbl-speaker-repair.webp",
    specs: {
      "Audio Output": "16W Dual Drivers with BassBoost",
      "Battery Life": "Up to 20 Hours Continuous Playback",
      "Connectivity": "Bluetooth 5.3, AUX 3.5mm, MicroSD Card slot",
      "Waterproofing": "IPX7 Full Submersion Waterproof",
      "TWS Pairing": "Link two speakers for 32W Stereo"
    },
    highlights: [
      "Deep bass for outdoors and parties",
      "IPX7 waterproof for rain and splashes",
      "20-hour battery life",
      "Compact cylinder with carry loop"
    ],
    compatibility: "Connects to any Bluetooth phone, tablet, or TV",
    description: "Compact 16W Bluetooth speaker with deep bass, IPX7 waterproofing, and up to 20 hours of playback.",
    seoTitle: "Portable Bluetooth Speaker Price in Itahari Nepal",
    seoDescription: "Buy waterproof 16W Bluetooth speakers in Itahari. Deep bass, 20-hour battery life, and 1-year warranty."
  },

  // Smart Home Devices
  {
    id: "smart-1",
    name: "Smart Wi-Fi RGB + Warm White LED Bulb (9W, E27/B22)",
    slug: "smart-wifi-rgb-led-bulb-9w",
    brand: "Tuya / Wipro Smart",
    category: "smart-home",
    subcategory: "smart-bulbs",
    price: 1150,
    originalPrice: 1500,
    inStock: true,
    warranty: "1 Year Replacement Warranty",
    image: "/images/smart-wifi-switch.jpg",
    specs: {
      "Wattage & Lumens": "9W (800 Lumens, equal to 60W incandescent)",
      "Colors": "16 Million Colors + Warm White to Cool White",
      "Connectivity": "Direct 2.4GHz Wi-Fi (No Hub Required)",
      "Voice Control": "Works with Google Home & Amazon Alexa",
      "App Control": "Smart Life / Tuya Smart App",
      "Lifespan": "25,000 Rated Hours"
    },
    highlights: [
      "Screws into a regular bulb holder, no hub",
      "Set on/off timers",
      "Adjust brightness and colour temperature",
      "Music and gaming lighting effects"
    ],
    compatibility: "Fits standard Nepali B22 pin or E27 screw sockets; 2.4GHz Wi-Fi",
    description: "9W smart Wi-Fi bulb with 16 million colours and tuneable white light. Screws into a regular holder — no hub needed.",
    seoTitle: "Smart Wi-Fi Bulb Price in Nepal (Itahari)",
    seoDescription: "Shop 9W Smart RGB Wi-Fi bulbs in Itahari. Works with Google Assistant and Alexa without a hub."
  },
  {
    id: "smart-2",
    name: "16A Heavy-Duty Smart Wi-Fi Plug with Energy Monitor",
    slug: "16a-smart-wifi-plug-energy-monitor",
    brand: "Tuya / Sonoff",
    category: "smart-home",
    subcategory: "smart-plugs-switches",
    price: 1750,
    originalPrice: 2200,
    inStock: true,
    warranty: "1 Year Official Warranty",
    image: "/images/smart-wifi-switch.jpg",
    specs: {
      "Max Load": "16A Heavy Duty (Up to 3500W Max)",
      "Energy Monitoring": "Live Voltage, Current, and Monthly kWh Tracking",
      "Connectivity": "2.4GHz Wi-Fi with Offline Memory",
      "Safety": "V0 Fire-retardant ABS housing & Child Safety Shutter",
      "Automation": "Countdown timer, recurring schedules, auto-cutoff"
    },
    highlights: [
      "16A handles water heaters, ACs and pumps",
      "Live power monitoring to cut waste",
      "Countdown timer and recurring schedules",
      "Remote control from anywhere in Nepal"
    ],
    compatibility: "Fits standard 16A power sockets used in Nepali homes",
    description: "Heavy-duty 16A smart plug for geysers, ACs, room heaters and water pumps, with live power monitoring.",
    seoTitle: "16A Smart Wi-Fi Plug with Energy Monitor, Nepal",
    seoDescription: "Automate geysers and appliances with heavy-duty 16A smart plugs in Itahari. Live energy meter and 1-year warranty."
  },
  {
    id: "smart-3",
    name: "360° 2K Pan-Tilt Smart Security Wi-Fi Camera (Color Night Vision)",
    slug: "360-2k-smart-security-camera",
    brand: "Imou / TP-Link Tapo",
    category: "smart-home",
    subcategory: "smart-security",
    price: 4299,
    originalPrice: 5200,
    inStock: true,
    warranty: "1 Year Replacement Warranty",
    image: "/images/shop-gadgets-display.webp",
    specs: {
      "Resolution": "2K Ultra HD (2304 x 1296)",
      "Field of View": "360° Horizontal Pan & 114° Vertical Tilt",
      "Night Vision": "Infrared Night Vision up to 10M + Full Color Night Mode",
      "Audio": "Two-Way Audio with microphone & siren",
      "Smart Detection": "AI Human Motion Detection & Smart Tracking",
      "Storage": "MicroSD card up to 256GB"
    },
    highlights: [
      "Human detection cuts false alarms",
      "Two-way talk to visitors, children or pets",
      "Built-in siren",
      "Live streaming on your phone"
    ],
    compatibility: "Connects via 2.4GHz Wi-Fi; mounts on wall, ceiling, or tabletop",
    description: "360-degree 2K security camera with pan-tilt, human detection, two-way audio, and microSD recording.",
    seoTitle: "360 2K Smart Security Camera in Itahari Nepal",
    seoDescription: "Buy 360-degree 2K smart security cameras in Itahari. Human tracking, night vision, two-way audio, and 1-year warranty."
  },

  // Power Banks & Charging
  {
    id: "power-1",
    name: "20,000mAh 22.5W Fast Charging Power Bank with Dual Input",
    slug: "20000mah-22-5w-fast-charging-power-bank",
    brand: "Remax / Ultima",
    category: "power-banks",
    subcategory: "high-capacity",
    price: 2899,
    originalPrice: 3600,
    inStock: true,
    warranty: "1 Year Official Warranty",
    image: "/images/my-power-20000mah.jpg",
    specs: {
      "Battery Capacity": "20,000mAh (74Wh) Lithium-Polymer Cells",
      "Fast Charging Standards": "22.5W Super Charge, PD 20W, QC 3.0, FCP/AFC",
      "Ports": "2x USB-A (22.5W) + 1x Two-Way Type-C (20W PD) + 1x Micro-USB",
      "Digital Display": "LED Percentage Battery Indicator",
      "Protection": "Smart circuit protection against overcharge and short circuits"
    },
    highlights: [
      "Charges most phones four to five times",
      "Fast-charges iPhones to 50 percent in 30 minutes",
      "Charge up to three devices at once",
      "Flight-safe capacity"
    ],
    compatibility: "Works with all iPhones, Samsung, Redmi, Realme, and earbuds",
    description: "20,000mAh power bank with 22.5W fast charging. Charges phones four to five times and is flight-safe.",
    seoTitle: "20000mAh Power Bank Price in Nepal (Itahari)",
    seoDescription: "Get original 20,000mAh 22.5W fast charging power banks in Itahari. LED display, multi-device support, and 1-year warranty."
  },
  {
    id: "power-2",
    name: "10,000mAh Ultra-Slim 20W PD Pocket Power Bank",
    slug: "10000mah-ultra-slim-20w-power-bank",
    brand: "Baseus / Joyroom",
    category: "power-banks",
    subcategory: "slim-portable",
    price: 1999,
    originalPrice: 2500,
    inStock: true,
    warranty: "1 Year Official Warranty",
    image: "/images/power-bank-compact.webp",
    specs: {
      "Battery Capacity": "10,000mAh (37Wh)",
      "Output Wattage": "20W Type-C Power Delivery + 18W USB-A QC 3.0",
      "Thickness": "Only 14.5mm slim; weighs 180g",
      "Body": "Matte anti-fingerprint finish",
      "Indicators": "4-Level LED battery gauge"
    },
    highlights: [
      "Slim pocket design",
      "20W PD for iPhone 12 to 16",
      "Low-current mode for earbuds and watches",
      "Charges typical phones two to two and a half times"
    ],
    compatibility: "All modern USB-C and Lightning smartphones and accessories",
    description: "Slim 10,000mAh pocket power bank with 20W USB-C PD. Charges phones two to two and a half times.",
    seoTitle: "Slim 10000mAh Power Bank in Itahari Nepal",
    seoDescription: "Buy lightweight 10000mAh 20W fast power banks in Itahari. Pocket-friendly, durable, with 1-year warranty."
  },
  {
    id: "power-3",
    name: "65W High-Power 20,000mAh Laptop & Smartphone Power Bank",
    slug: "65w-laptop-power-bank-20000mah",
    brand: "Baseus Blade / Awei",
    category: "power-banks",
    subcategory: "laptop-charging",
    price: 5499,
    originalPrice: 6500,
    inStock: true,
    warranty: "1 Year Official Replacement Warranty",
    image: "/images/my-power-20000mah.jpg",
    specs: {
      "Capacity": "20,000mAh (74Wh)",
      "Max Power Output": "65W Type-C Power Delivery 3.0 (Powers USB-C Laptops)",
      "Inputs": "60W Fast Recharging Input",
      "Outputs": "2x Type-C + 2x USB-A (4-port simultaneous output)",
      "Display": "Digital screen shows remaining time, output wattage, and percentage"
    },
    highlights: [
      "Charges MacBook, Dell XPS, ThinkPad and other USB-C laptops",
      "Recharges itself in under two hours",
      "Digital screen shows voltage, current and status",
      "Powers drones, cameras and consoles"
    ],
    compatibility: "Laptops with USB-C PD charging, all smartphones, tablets, cameras",
    description: "65W, 20,000mAh power bank that powers laptops, phones and tablets, with a digital screen showing real-time status.",
    seoTitle: "65W Laptop Power Bank Price in Nepal (Itahari)",
    seoDescription: "Buy 65W laptop and smartphone power banks in Itahari. Recharges laptops on the go with 1-year warranty."
  },
  {
    id: "power-4",
    name: "MY POWER M12 10,000mAh 22.5W Fast Charging Power Bank",
    slug: "my-power-m12-10000mah-22-5w-power-bank",
    brand: "MY POWER",
    category: "power-banks",
    subcategory: "slim-portable",
    price: 3500,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/my-power-m12-10000mah.jpeg",
    specs: {
      "Model": "M12",
      "Battery Capacity": "10,000mAh",
      "Fast Charging": "22.5W fully compatible fast charging",
      "Display": "LED digital battery percentage display",
      "Body": "Textured matte black finish"
    },
    highlights: [
      "22.5W fast charging",
      "LED digital percentage display",
      "Pocket-friendly 10,000mAh size",
      "Flight-safe capacity"
    ],
    compatibility: "Works with Android phones, iPhones, earbuds and other USB-charged gadgets",
    description: "MY POWER M12 is a 10,000mAh power bank with 22.5W fast charging and a digital LED display that shows the exact battery percentage.",
    seoTitle: "MY POWER M12 10000mAh Power Bank Price in Nepal",
    seoDescription: "Buy MY POWER M12 10,000mAh 22.5W fast charging power bank in Itahari, Nepal with LED display and replacement warranty."
  },
  {
    id: "power-5",
    name: "MY POWER M259fc 20,000mAh 22.5W Fast Charging Power Bank",
    slug: "my-power-m259fc-20000mah-22-5w-power-bank",
    brand: "MY POWER",
    category: "power-banks",
    subcategory: "high-capacity",
    price: 4800,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/my-power-m259fc-20000mah.jpeg",
    specs: {
      "Model": "M259fc",
      "Battery Capacity": "20,000mAh",
      "Fast Charging": "22.5W fast charging",
      "Display": "LED digital battery percentage display",
      "Body": "Black finish with glossy display panel"
    },
    highlights: [
      "22.5W fast charging",
      "20,000mAh for several phone charges",
      "Digital percentage display",
      "Suitable for Xiaomi and other Android phones"
    ],
    compatibility: "Works with Xiaomi/Redmi, Samsung, Realme, iPhones and earbuds",
    description: "MY POWER M259fc is a 20,000mAh fast charging power bank with 22.5W output and a digital display, built for travel and load-shedding.",
    seoTitle: "MY POWER M259fc 20000mAh Power Bank Price in Nepal",
    seoDescription: "Buy MY POWER M259fc 20,000mAh 22.5W fast charging power bank in Itahari, Nepal with digital display and replacement warranty."
  },
  {
    id: "power-6",
    name: "MY POWER M512 50,000mAh 22.5W High Capacity Power Bank",
    slug: "my-power-m512-50000mah-22-5w-power-bank",
    brand: "MY POWER",
    category: "power-banks",
    subcategory: "extra-capacity",
    price: 6000,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/my-power-m512-50000mah.jpeg",
    specs: {
      "Model": "M512",
      "Battery Capacity": "50,000mAh",
      "Fast Charging": "22.5W fully compatible fast charging",
      "Display": "LED digital battery percentage display",
      "Extras": "Built-in carry strap, multiple output ports"
    },
    highlights: [
      "50,000mAh for several days off-grid",
      "22.5W fast charging",
      "Carry strap for easy handling",
      "Digital percentage display"
    ],
    compatibility: "Works with phones, tablets, earbuds and other USB-charged devices",
    description: "MY POWER M512 is a 50,000mAh high capacity power bank with 22.5W fast charging, a digital display and a carry strap. Best for camping, travel and long power cuts.",
    seoTitle: "MY POWER M512 50000mAh Power Bank Price in Nepal",
    seoDescription: "Buy MY POWER M512 50,000mAh high capacity 22.5W power bank in Itahari, Nepal. Digital display, carry strap and replacement warranty."
  },
  {
    id: "power-7",
    name: "10,000mAh Power Bank with 4 Built-In Cables (Lightning, Type-C, Micro-USB)",
    slug: "10000mah-power-bank-built-in-cables",
    brand: "JIUMESS",
    category: "power-banks",
    subcategory: "built-in-cables",
    price: 4200,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/10000mah-built-in-cables-power-bank.jpeg",
    specs: {
      "Battery Capacity": "10,000mAh",
      "Built-In Cables": "Lightning, Type-C and USB-style connectors stored on the back",
      "Display": "4-level LED indicator (25 / 50 / 75 / 100%)",
      "Body": "Slim black body with cable slots"
    },
    highlights: [
      "No separate cable needed",
      "Built-in cables for iPhone and Android",
      "Percentage LED indicator",
      "Slim pocket-friendly size"
    ],
    compatibility: "Works with iPhones (Lightning) and Android phones (Type-C / Micro-USB)",
    description: "10,000mAh power bank with multiple built-in charging cables, so you can charge iPhone and Android without carrying a cable.",
    seoTitle: "10000mAh Power Bank with Built-In Cables in Nepal",
    seoDescription: "Buy a 10,000mAh power bank with built-in Lightning and Type-C cables in Itahari, Nepal. No loose cables needed."
  },
  {
    id: "power-8",
    name: "Hoco Mini 10,000mAh Power Bank with Built-In Cable",
    slug: "hoco-mini-10000mah-power-bank",
    brand: "Hoco",
    category: "power-banks",
    subcategory: "slim-portable",
    price: 3800,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/hoco-mini-10000mah-power-bank.jpeg",
    specs: {
      "Battery Capacity": "10,000mAh",
      "Built-In Cables": "Lightning and Type-C cables with carry loop",
      "Ports": "1x Type-C + 1x USB-A",
      "Colours": "Black and Purple",
      "Body": "Compact square design"
    },
    highlights: [
      "Compact mini size",
      "Built-in Lightning and Type-C cables",
      "Type-C and USB-A ports",
      "Available in black and purple"
    ],
    compatibility: "Works with iPhones and Android phones",
    description: "Hoco mini 10,000mAh power bank with built-in Lightning and Type-C cables and a carry loop. Small enough for a pocket.",
    seoTitle: "Hoco Mini 10000mAh Power Bank Price in Nepal",
    seoDescription: "Buy Hoco mini 10,000mAh power bank with built-in cables in Itahari, Nepal. Compact, Type-C and USB-A ports."
  },
  {
    id: "power-9",
    name: "UGREEN Magnetic Wireless Power Bank with USB-C",
    slug: "ugreen-magnetic-wireless-power-bank",
    brand: "UGREEN",
    category: "power-banks",
    subcategory: "magnetic-wireless",
    price: 5500,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/ugreen-magnetic-wireless-power-bank.png",
    specs: {
      "Type": "Magnetic wireless (MagSafe-style) power bank",
      "Wireless Charging": "Magnetic ring on the back for wireless charging",
      "Wired Port": "1x USB-C",
      "Indicator": "LED battery indicator dots",
      "Capacity": "Ask the shop to confirm",
      "Output Wattage": "Ask the shop to confirm"
    },
    highlights: [
      "Snaps magnetically onto compatible phones",
      "Wireless charging with no cable",
      "USB-C port for wired charging",
      "Slim, compact body"
    ],
    compatibility: "Designed for MagSafe-compatible iPhones and other phones with magnetic wireless charging",
    description: "UGREEN magnetic wireless power bank that attaches to the back of a compatible phone and charges without a cable, with a USB-C port as well.",
    seoTitle: "UGREEN Magnetic Wireless Power Bank Price in Nepal",
    seoDescription: "Buy UGREEN magnetic wireless power bank with USB-C in Itahari, Nepal. MagSafe-style, compact and replacement warranty."
  },
  {
    id: "power-10",
    name: "3-Port Power Bank (USB-C + 2x USB-A, up to 15W)",
    slug: "3-port-15w-power-bank",
    brand: "Himal Selection",
    category: "power-banks",
    subcategory: "multi-port",
    price: 3600,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/3-port-15w-power-bank.png",
    specs: {
      "Ports": "1x USB-C + 2x USB-A",
      "Total Output": "Up to 15W across 3 ports",
      "Body": "Matte black with side power button",
      "Capacity": "Ask the shop to confirm"
    },
    highlights: [
      "Charge up to three devices at once",
      "USB-C and dual USB-A ports",
      "Up to 15W total charging",
      "Simple matte black design"
    ],
    compatibility: "Works with phones, earbuds, watches and other USB-charged devices",
    description: "Black power bank with USB-C and two USB-A ports that charges up to three devices at once, with up to 15W total output.",
    seoTitle: "3-Port 15W Power Bank Price in Nepal, Itahari",
    seoDescription: "Buy a 3-port USB-C and dual USB-A power bank in Itahari, Nepal. Charge three devices at once with replacement warranty."
  },
  {
    id: "power-11",
    name: "Anker Dual USB-A Portable Power Bank",
    slug: "anker-dual-usb-power-bank",
    brand: "Anker",
    category: "power-banks",
    subcategory: "multi-port",
    price: 4500,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/anker-dual-usb-power-bank.png",
    specs: {
      "Ports": "2x USB-A output",
      "Input": "Micro-USB",
      "Indicator": "4 LED battery indicator dots",
      "Body": "Compact matte black",
      "Capacity": "Ask the shop to confirm",
      "Output Wattage": "Ask the shop to confirm"
    },
    highlights: [
      "Two USB-A ports for two devices at once",
      "4-dot LED battery indicator",
      "Compact pocket-friendly body",
      "Micro-USB recharging"
    ],
    compatibility: "Works with phones, earbuds and other USB-A charged devices",
    description: "Compact black Anker power bank with two USB-A output ports, a micro-USB input and a 4-dot LED battery indicator.",
    seoTitle: "Anker Dual USB Power Bank Price in Nepal",
    seoDescription: "Buy Anker dual USB power bank in Itahari, Nepal. Compact, two USB-A ports, LED indicator and replacement warranty."
  },
  {
    id: "power-12",
    name: "Aukey Power Bank with Built-In USB-C Cable and Digital Display",
    slug: "aukey-built-in-usbc-cable-power-bank",
    brand: "Aukey",
    category: "power-banks",
    subcategory: "built-in-cables",
    price: 5200,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/aukey-built-in-usbc-cable-power-bank.png",
    specs: {
      "Built-In Cable": "Attached USB-C cable",
      "Display": "Small digital display",
      "Colours": "Black and White",
      "Capacity": "Appears to be 20,000mAh - Ask the shop to confirm",
      "Output Wattage": "Ask the shop to confirm",
      "Ports": "Multiple ports - Ask the shop to confirm"
    },
    highlights: [
      "Built-in USB-C cable, nothing extra to carry",
      "Digital display shows battery status",
      "Available in black and white",
      "Compact rounded design"
    ],
    compatibility: "Works with USB-C phones, tablets and other USB-charged devices",
    description: "Aukey power bank with an attached USB-C cable and a digital display, available in black and white.",
    seoTitle: "Aukey Power Bank with Built-In USB-C Cable Price in Nepal",
    seoDescription: "Buy Aukey power bank with built-in USB-C cable and digital display in Itahari, Nepal with replacement warranty."
  },
  {
    id: "power-13",
    name: "Silicon Power QS58 20,000mAh Power Bank",
    slug: "silicon-power-qs58-20000mah-power-bank",
    brand: "Silicon Power",
    category: "power-banks",
    subcategory: "high-capacity",
    price: 5000,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/silicon-power-qs58-20000mah-power-bank.png",
    specs: {
      "Model": "QS58",
      "Battery Capacity": "20,000mAh",
      "Colours": "White and Black",
      "Output Wattage": "Ask the shop to confirm",
      "Ports": "Ask the shop to confirm"
    },
    highlights: [
      "20,000mAh capacity",
      "Model QS58 with fast-charging focus",
      "Available in white and black",
      "Slim rectangular body"
    ],
    compatibility: "Works with phones, tablets and USB-charged devices",
    description: "Silicon Power QS58 is a 20,000mAh power bank in white and black, built for more power and less waiting.",
    seoTitle: "Silicon Power QS58 20000mAh Power Bank Price in Nepal",
    seoDescription: "Buy Silicon Power QS58 20,000mAh power bank in Itahari, Nepal with replacement warranty."
  },
  {
    id: "power-14",
    name: "Goboult Compact Power Bank with LED Display and Built-In Braided Cable",
    slug: "goboult-compact-power-bank",
    brand: "Goboult",
    category: "power-banks",
    subcategory: "built-in-cables",
    price: 4000,
    inStock: true,
    warranty: "6 Months Replacement Warranty",
    image: "/images/goboult-compact-power-bank.png",
    specs: {
      "Display": "LED battery percentage display",
      "Built-In Cable": "Orange braided cable with carry loop",
      "Body": "Compact black body",
      "Capacity": "Ask the shop to confirm",
      "Output Wattage": "Ask the shop to confirm"
    },
    highlights: [
      "Built-in braided cable with carry loop",
      "LED percentage display",
      "Compact, fits in the palm",
      "Nothing extra to carry"
    ],
    compatibility: "Works with phones and other USB-charged devices",
    description: "Compact black Goboult power bank with an LED percentage display and a built-in orange braided cable with a carry loop.",
    seoTitle: "Goboult Compact Power Bank Price in Nepal",
    seoDescription: "Buy Goboult compact power bank with built-in braided cable and LED display in Itahari, Nepal with replacement warranty."
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter(p => p.category === category);
}
