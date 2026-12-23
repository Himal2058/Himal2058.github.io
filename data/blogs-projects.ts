import type { BlogPost } from './blogs';

/**
 * Student and maker project guides that support the project services pages.
 * General electronics knowledge only: no prices, no claims about past projects.
 */
const common = {
  intent: 'Informational',
  isPillar: false,
  publishedDate: '2026-12-09',
  cluster: 'projects'
};

export const projectGuidePosts: BlogPost[] = [
  {
    ...common,
    id: 'project-guide-1',
    title: 'Line-Following Robot: Parts and Logic Explained',
    h1: 'How a line-following robot works: parts and logic',
    slug: 'line-following-robot-parts-and-logic-nepal',
    primaryQuery: 'line following robot arduino',
    secondaryQueries: ['line follower robot parts list', 'robotics project for students Nepal', 'ir sensor line follower'],
    targetAudience: 'Students in Morang and Sunsari building their first line-following robot.',
    problemSolved: 'Explains the parts, the decision logic and the usual reasons a line follower fails.',
    parentClusterUrl: '/robotics-projects/robotics',
    relatedClusterSlugs: [],
    outline: ['What you need', 'How it decides', 'Common problems'],
    readTime: '5 min read',
    seoTitle: 'Line-Following Robot: Parts and Logic Explained',
    seoDescription: 'The parts a line-following robot needs, the simple logic behind it, and the common reasons it leaves the line.',
    image: '/images/pc-board-teardown.webp',
    excerpt: 'A line follower needs a controller, two sensors, a motor driver and two motors. This is how they work together.',
    content: `A line-following robot drives along a dark line on a light surface. It is one of the most common first robotics projects.

## What you need

- **A controller board**, such as an Arduino Uno or Nano.
- **Two or more infrared sensors** that detect whether they are over the dark line or the light floor.
- **A motor driver module** to run the motors, because a controller pin cannot power a motor directly. See [motor driver basics](/blog/motor-driver-basics-arduino-nepal).
- **Two DC gear motors with wheels** and a caster or ball wheel for balance.
- **A battery supply** and a chassis to mount everything.

## How it decides

With two sensors, one on each side of the line, the logic is simple:

1. Both sensors see the light floor: drive straight.
2. The left sensor sees the line: the robot has drifted right, so turn left.
3. The right sensor sees the line: turn right.
4. Both see the line: stop, or treat it as a junction.

The code reads both sensors in a loop and sets the left and right motor speeds to match.

## Common problems

- **The robot wanders off the line.** Check the sensor height. Too far from the floor and the reading becomes unreliable. Adjust the sensitivity on the module.
- **It works in one room and not another.** Bright sunlight and shiny floors confuse infrared sensors. Test in the place where the robot will run.
- **It turns too late or overshoots.** The robot is going too fast for its sensor spacing. Lower the speed.
- **It slows down as the battery drains.** Motors need a healthy battery. Recharge or replace it.
- **It spins in circles.** A motor is wired backwards. Swap its two wires.

Want help planning or fixing a robot? See our [robotics project help](/robotics-projects/robotics), or ask about [robotics parts](/robotics-parts).

## Planning the build

Start with a simple, stable chassis. Put the sensors at the front, close to the floor and a little ahead of the wheels, so the robot reacts before it leaves the line. Keep the heavy battery low and near the drive wheels, because a robot that tips or drags a wheel will not follow a line well.

## Choosing sensors

- **Two sensors** are enough for a first robot on a wide, smooth line.
- **Three or five sensors** let the robot sense how far it has drifted, so it can turn gently instead of sharply.
- **Line width and colour matter.** A black line of electrical tape on a white board is the usual practice track. Test your sensors on the actual surface you will use.

## Smoother turns

A basic robot turns hard left or right, which makes it wobble. A smoother way is to slow one wheel a little when the line drifts to that side, and slow it more as the drift grows. This is the idea behind proportional control, and you can add it step by step after the basic version works.

## Test in steps

1. Check each sensor alone and note its reading over the line and over the floor.
2. Run the motors with the wheels lifted to confirm direction.
3. Place the robot on a straight line at low speed.
4. Add curves, then raise the speed a little at a time.
5. Mark any junctions or gaps so you can decide how the robot should handle them.

If you are building for a school or college project and want help choosing parts, see our [robotics parts](/robotics-parts) page or [project help](/robotics-projects).`,
    faqs: [
      { question: 'How many sensors does a line-following robot need?', answer: 'Two is enough for a simple robot. More sensors let the robot follow sharper curves and handle junctions more smoothly.' },
      { question: 'Why does my line follower leave the line?', answer: 'The usual causes are sensor height and sensitivity, speed that is too high, uneven lighting and a weak battery.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-2',
    title: 'Arduino I2C LCD Wiring: SDA, SCL and the Address',
    h1: 'Arduino I2C LCD wiring guide: SDA, SCL and the address',
    slug: 'arduino-i2c-lcd-wiring-guide-nepal',
    primaryQuery: 'arduino i2c lcd wiring',
    secondaryQueries: ['16x2 lcd i2c arduino', 'lcd i2c address 0x27', 'lcd blank arduino fix', 'lcd sda scl pin', 'sda scl pin arduino lcd'],
    targetAudience: 'Students and makers connecting a 16x2 I2C LCD to an Arduino.',
    problemSolved: 'Shows the four-wire connection and fixes the usual blank-screen problems.',
    parentClusterUrl: '/robotics-projects/arduino-projects',
    relatedClusterSlugs: [],
    outline: ['The four wires', 'Library and address', 'Blank screen fixes'],
    readTime: '4 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'LCD SDA SCL Pin: Arduino I2C LCD Wiring and Address',
    seoDescription: 'LCD SDA SCL pin for Arduino: connect SDA to A4 and SCL to A5 on Uno and Nano. 16x2 I2C LCD wiring, 0x27 address and fixes for a blank screen.',
    image: '/images/oscilloscope-motherboard-testing.webp',
    excerpt: 'An I2C LCD needs only four wires. If the screen stays blank, the address or the contrast is usually the cause.',
    content: `A 16x2 character LCD with an I2C backpack needs only four wires, which leaves your other pins free. **The LCD SDA pin goes to A4 and the SCL pin goes to A5** on an Arduino Uno or Nano.

## The four wires

On an Arduino Uno or Nano:

- **GND** to GND
- **VCC** to 5V
- **SDA** to A4
- **SCL** to A5

On an Arduino Mega, SDA is pin 20 and SCL is pin 21. ESP32 boards default to GPIO 21 (SDA) and GPIO 22 (SCL). The full table for every common board is in our [SDA and SCL pin guide](/blog/arduino-sda-scl-pins-uno-nano-mega-esp32).

## Library and address

Install a LiquidCrystal I2C library from the Library Manager. In your sketch, you create the display with its I2C address, then the number of columns and rows, 16 and 2.

Most backpacks use address **0x27** or **0x3F**. If you do not know yours, run an I2C scanner sketch. It prints the address it finds in the serial monitor.

After creating the display, call the initialise function and turn on the backlight, then print text at a chosen column and row.

## Blank screen fixes

1. **Turn the contrast screw.** The small blue potentiometer on the backpack sets contrast. A screen with the backlight on and no text often just needs it adjusted.
2. **Check the address.** The wrong address gives a blank screen. Use the scanner.
3. **Check SDA and SCL.** They are easy to swap or to connect to the wrong pins.
4. **Check power.** The LCD needs a stable 5V. A weak USB port can cause a dim or garbled display.
5. **Check the library.** Some libraries have slightly different function names. Use the examples that come with the library you installed.

For more help with Arduino builds, see our [Arduino project help](/robotics-projects/arduino-projects). Need an LCD or I2C module? See [robotics parts](/robotics-parts).

**Need help?** Himal Electronics, Sundarharaincha near Itahari: Arduino boards, I2C LCDs and sensors are available on request. See the [robotics parts page](/robotics-parts). Call or WhatsApp us on the buttons below.
`,
    faqs: [
      { question: 'Which Arduino pins do SDA and SCL use?', answer: 'On an Uno or Nano, SDA is A4 and SCL is A5. On a Mega, they are pins 20 and 21.' },
      { question: 'What is the I2C address of my LCD?', answer: 'Often 0x27 or 0x3F. Run an I2C scanner sketch to find the exact address.' },
      { question: 'My LCD backlight is on but shows nothing. Why?', answer: 'Usually the contrast is set wrong or the address is wrong. Turn the contrast screw on the backpack first.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-3',
    title: 'Motor Driver Basics for Arduino Projects',
    h1: 'Motor driver basics for Arduino projects',
    slug: 'motor-driver-basics-arduino-nepal',
    primaryQuery: 'motor driver arduino',
    secondaryQueries: ['l298n motor driver', 'h bridge explained', 'arduino dc motor control'],
    targetAudience: 'Students driving DC motors from an Arduino for the first time.',
    problemSolved: 'Explains why a driver is needed, how direction and speed are controlled and the wiring rules that prevent problems.',
    parentClusterUrl: '/robotics-parts',
    relatedClusterSlugs: [],
    outline: ['Why a driver', 'Direction and speed', 'Power and ground'],
    readTime: '5 min read',
    seoTitle: 'Motor Driver for Arduino: How It Works (L298N, L293D)',
    seoDescription: 'What a motor driver does, how direction and speed work and the power and ground rules for L298N and L293D modules. Motor drivers available in Itahari.',
    image: '/images/multimeter-power-board-testing.webp',
    excerpt: 'An Arduino pin cannot run a motor. A driver module does the heavy lifting, and the wiring rules matter.',
    content: `Motors draw far more current than an Arduino pin can supply. A motor driver sits between the controller and the motor to handle that current.

## Why you need a driver

A controller pin can supply only a small current. A motor can need much more, especially when it starts or stalls. Connecting a motor straight to a pin can damage the board. The driver takes a small control signal and switches the motor's own power supply.

## Direction and speed

Most modules, such as the L298N or L293D, contain an **H-bridge**. By choosing which two switches are on, the driver sends current through the motor one way or the other, which reverses direction.

For speed, the controller sends a **PWM** signal to the driver's enable pin. PWM switches the motor on and off very fast. A longer on-time gives a higher average power and a faster motor.

## Power and ground

These rules prevent most problems:

- **Power the motors from a separate battery pack**, not from the Arduino's 5V pin.
- **Join the grounds.** The battery ground, the driver ground and the Arduino ground must be connected together, or the control signals will not work.
- **Expect a voltage drop.** Older drivers such as the L298N lose a couple of volts across the chip, so the motors get less than the battery voltage.
- **Watch for heat.** A driver that gets very hot is overloaded or the motor is stalling.
- **Check the current rating** of the driver against the motor's current.

## Common problems

- **Motor does not move.** Check the enable pin, the motor power and the shared ground.
- **Motor runs one way only.** Check both direction pins in your code.
- **Arduino resets when the motor starts.** The motors are sharing a weak supply with the board. Use a separate battery for the motors.

See our [robotics project help](/robotics-projects/robotics) for builds, and [robotics parts](/robotics-parts) for motors and drivers.

## Common driver modules

- **L298N:** a low-cost module that drives two DC motors. It is easy to find and good for learning, but it loses some voltage as heat, so it suits small robots rather than high-power builds.
- **L293D:** a small chip for lighter motors, often found on simple motor shields.
- **TB6612 and similar modules:** more efficient than the L298N, which helps when battery life matters.

Check the voltage and current rating of both the driver and your motors before you connect anything.

## Basic wiring idea

For a two-motor module, each motor has two direction inputs and one enable or speed input. Connect the direction inputs to digital pins and the enable pin to a PWM pin. Connect the motor wires to the module's output terminals, the battery to its power terminals, and join the grounds of the battery, driver and Arduino.

## Setting direction and speed in code

To turn a motor forward, set one direction input high and the other low. Swap them to reverse, and set both low to stop. Then write a PWM value to the enable pin: zero is stopped and the maximum value is full speed. Start at a low value, confirm the direction, and raise the speed a little at a time.

## Choosing a driver for your project

Match the driver to the motor. A small toy-sized gear motor runs happily on an L298N or L293D. A motor that draws several amps when it stalls needs a driver with a higher current rating and a heat sink. If you are unsure of the motor's current, check its label or ask us; a stalled motor can draw much more than it does when running freely.

## More driver guides

Compare the L298N, L293D, TB6612 and BTS7960 in [how to choose a motor driver](/blog/how-to-choose-motor-driver-nepal). If your project uses a stepper motor, read the [stepper motor driver guide](/blog/stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal). Himal Electronics supplies motor drivers, stepper motor drivers and other electronic components on request, so message us the motor details and we confirm availability and price.`,
    faqs: [
      { question: 'Can I connect a motor straight to an Arduino pin?', answer: 'No. A pin cannot supply enough current and the motor can damage the board. Use a motor driver.' },
      { question: 'How do I control motor speed?', answer: 'Send a PWM signal to the driver\'s enable pin. A higher duty cycle gives a faster motor.' },
      { question: 'Why must the grounds be connected?', answer: 'The driver reads the control signals relative to its own ground. Without a shared ground, the signals have no common reference and the motor will not respond correctly.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-4',
    title: 'ESP8266 vs ESP32: Which Board for Your Project?',
    h1: 'ESP8266 vs ESP32: which board should you choose?',
    slug: 'esp8266-vs-esp32-which-board-nepal',
    primaryQuery: 'esp8266 vs esp32',
    secondaryQueries: ['nodemcu esp8266 project', 'esp32 wifi project Nepal', 'which esp board to buy'],
    targetAudience: 'Makers and students choosing a Wi-Fi board for a project.',
    problemSolved: 'Compares the two boards in plain terms and says which projects suit each.',
    parentClusterUrl: '/robotics-projects/esp32-esp8266-projects',
    relatedClusterSlugs: [],
    outline: ['What they share', 'What differs', 'Which to choose', 'Power problems'],
    readTime: '5 min read',
    seoTitle: 'ESP8266 vs ESP32: Which Board to Choose',
    seoDescription: 'A plain comparison of ESP8266 (NodeMCU) and ESP32 boards, with advice on which suits Wi-Fi switches, sensors and larger projects.',
    image: '/images/pc-board-teardown.webp',
    excerpt: 'Both add Wi-Fi to a project. The ESP32 has more pins and Bluetooth, the ESP8266 is simpler and cheaper.',
    content: `The ESP8266 and the ESP32 are small Wi-Fi boards popular for home automation and sensor projects.

## What they share

Both connect to Wi-Fi, can be programmed with the Arduino IDE, and run from USB power while you develop. Both are used for Wi-Fi switches, sensor monitoring and small web pages.

## What differs

- **ESP8266 (for example NodeMCU):** simpler, usually cheaper, enough pins for many projects, Wi-Fi only.
- **ESP32:** more pins and more memory, a faster processor, and Bluetooth as well as Wi-Fi.

Check the exact board you have, since pin names and numbers differ between boards and between versions.

## Which to choose

- **A Wi-Fi relay or switch:** an ESP8266 is usually enough.
- **Reading a few sensors and sending data:** either works.
- **Many sensors, Bluetooth or a bigger project:** the ESP32 is the safer choice.

## Power problems

If your board keeps restarting or loses Wi-Fi, check the power first. A weak USB cable or port is a common cause. Relays and motors on the same supply can also cause resets. Give them a separate supply and join the grounds.

Need help choosing or building? See our [ESP32 and ESP8266 project help](/robotics-projects/esp32-esp8266-projects), and for controlling mains devices, read [relay and home automation safety](/blog/relay-home-automation-safety-basics-nepal).

## Pins, memory and voltage

An ESP8266 board such as a NodeMCU has fewer usable pins, and some of them affect how the board starts, so a pin that works in one project can cause a boot problem in another. An ESP32 has more pins and more memory, which helps when you add several sensors or a display. Both boards use **3.3 V logic**. Do not connect a 5 V signal straight to a pin, and use a level shifter or a voltage divider where you need to.

## Programming and libraries

Both boards work with the Arduino IDE after you add the board package, and many libraries support both. Install the board package for your exact board, choose the right board name and port, and use the example sketches to confirm that it connects to Wi-Fi before you build the rest of the project.

## Typical projects

- **Wi-Fi relay or smart plug controller:** an ESP8266 is often enough.
- **Temperature and humidity logger:** either board works, and the ESP32 gives you room to add more sensors.
- **A small web page or dashboard on the local network:** both can do it, and the ESP32 copes better with more connections.
- **Bluetooth features or many inputs:** choose the ESP32.

## Safety with mains devices

If your project switches a light or an appliance on mains power, use a properly rated relay module, keep the high-voltage side enclosed and separate from the low-voltage side, and do not work on it while it is plugged in. Read our guide to [relay and home automation safety](/blog/relay-home-automation-safety-basics-nepal) before you connect any mains device, and ask for help if you are not sure.

When you are ready to build, see our [ESP32 and ESP8266 project help](/robotics-projects/esp32-esp8266-projects) or browse [robotics parts](/robotics-parts).`,
    faqs: [
      { question: 'Can I program an ESP8266 or ESP32 with the Arduino IDE?', answer: 'Yes. Install the board package for your board in the Arduino IDE.' },
      { question: 'Does the ESP8266 have Bluetooth?', answer: 'No. The ESP32 has Bluetooth as well as Wi-Fi.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-5',
    title: '3D Printing Basics for Student Projects',
    h1: '3D printing basics for student projects',
    slug: '3d-printing-basics-for-student-projects-nepal',
    primaryQuery: '3d printing for students',
    secondaryQueries: ['3d printed enclosure electronics', 'fdm 3d printing basics', '3d printing Itahari'],
    targetAudience: 'Students and makers planning a 3D-printed part for a project.',
    problemSolved: 'Explains how 3D printing works and how to design parts that print well.',
    parentClusterUrl: '/robotics-projects/3d-printing',
    relatedClusterSlugs: [],
    outline: ['How it works', 'What it suits', 'Design tips'],
    readTime: '5 min read',
    seoTitle: '3D Printing Basics for Student Projects',
    seoDescription: 'How 3D printing works, what it suits in student and electronics projects, and design tips for stronger parts.',
    image: '/images/pc-board-teardown.webp',
    excerpt: 'A 3D printer builds a part layer by layer. A few design habits make parts stronger and easier to print.',
    content: `Most hobby 3D printers melt plastic filament and place it layer by layer. This is called FDM printing.

## How it works

You start with a 3D model on a computer. Slicing software cuts the model into thin layers and creates instructions for the printer. The printer then builds the part from the bottom up.

## What it suits

- Enclosures and brackets for electronics projects
- Prototypes you want to test quickly
- One-off parts that are hard to buy
- Custom mounts, gears and holders

It is less suited to parts that must be very strong in every direction or that need very smooth surfaces without finishing.

## Design tips

1. **Print with the strong direction in mind.** Layers are the weak point, so avoid loads that pull layers apart.
2. **Avoid big overhangs.** Parts that hang in the air need support, which adds cleanup.
3. **Leave clearance for fit.** Printed holes come out slightly small, so leave a little extra space for screws and shafts.
4. **Keep walls thick enough.** Very thin walls break easily.
5. **Choose the material for the use.** Plastics differ in strength, heat resistance and flexibility. Ask before you choose.

## For electronics projects

Measure your board, connectors and mounting holes, and draw where cables and buttons will go. Print a test piece before you print a big one.

Planning a printed part? See our [3D printing enquiries page](/robotics-projects/3d-printing), or [CNC making](/robotics-projects/cnc-making) for panels and flat parts.`,
    faqs: [
      { question: 'What can I make with 3D printing?', answer: 'Enclosures, brackets, mounts, prototypes and one-off parts for projects.' },
      { question: 'Why do my printed holes not fit my screws?', answer: 'Printed holes usually come out slightly smaller than designed. Add a little clearance in the model.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-6',
    title: 'CNC Making Basics for Projects',
    h1: 'CNC making basics for projects',
    slug: 'cnc-making-basics-for-projects-nepal',
    primaryQuery: 'cnc making for projects',
    secondaryQueries: ['cnc router basics', 'cnc panel for electronics', 'cnc machining Itahari'],
    targetAudience: 'Students and makers wondering whether CNC suits their project part.',
    problemSolved: 'Explains what CNC making is, what it suits and how to prepare a design.',
    parentClusterUrl: '/robotics-projects/cnc-making',
    relatedClusterSlugs: [],
    outline: ['What CNC is', 'What it suits', 'Preparing a design'],
    readTime: '4 min read',
    seoTitle: 'CNC Making Basics for Projects and Prototypes',
    seoDescription: 'What CNC making is, what kinds of project parts it suits, and how to prepare a design.',
    image: '/images/pc-board-teardown.webp',
    excerpt: 'CNC cuts a part from a design file. It suits flat panels, enclosures and precise one-off parts.',
    content: `CNC stands for computer numerical control. A CNC machine follows a digital design to cut or carve a part from a block or sheet, rather than building it up layer by layer like a 3D printer.

## What CNC suits

- Flat panels and front plates for electronics enclosures
- Mounting plates for boards and motors
- Precise one-off or small-batch parts
- Parts that need a smooth, flat finish

## How it differs from 3D printing

3D printing adds material, which suits complex shapes. CNC removes material, which suits flat, precise parts in a chosen material. Each has strengths, and some projects use both. See our [3D printing basics](/blog/3d-printing-basics-for-student-projects-nepal).

## Preparing a design

1. **Draw the part with sizes.** A clear drawing is the starting point.
2. **Mark holes and cut-outs** for screws, connectors and buttons.
3. **Choose the material and thickness** for the job.
4. **Say how many you need** and what the part is for.
5. **Keep inside corners realistic.** A round cutting tool cannot cut a perfectly sharp inside corner.

Send your drawing and requirements through our [CNC making page](/robotics-projects/cnc-making) and we confirm what can be done.`,
    faqs: [
      { question: 'What is CNC?', answer: 'Computer numerical control: a machine follows a digital design to cut or carve a part.' },
      { question: 'What should I send for a CNC enquiry?', answer: 'A drawing with sizes, the material, the number of pieces and what the part is for.' }
    ]
  },
  {
    ...common,
    id: 'project-guide-7',
    title: 'Relay and Home Automation Safety Basics',
    h1: 'Relay and home automation safety basics',
    slug: 'relay-home-automation-safety-basics-nepal',
    primaryQuery: 'relay home automation safety',
    secondaryQueries: ['relay module mains wiring', 'esp8266 relay switch', 'home automation project Nepal'],
    targetAudience: 'Makers building a relay or Wi-Fi switch for lights and appliances.',
    problemSolved: 'Explains how relays work and the safety rules for projects that switch mains power.',
    parentClusterUrl: '/robotics-projects/automation-projects',
    relatedClusterSlugs: [],
    outline: ['What a relay does', 'Safety rules', 'Common problems'],
    readTime: '5 min read',
    seoTitle: 'Relay and Home Automation Safety Basics',
    seoDescription: 'How relays switch lights and appliances from a controller, and the safety rules for projects that touch mains voltage.',
    image: '/images/multimeter-power-board-testing.webp',
    excerpt: 'A relay lets a small controller switch a big load. Mains voltage is dangerous, so safety comes first.',
    content: `A relay is an electrically controlled switch. A small controller signal switches a separate circuit that can carry a bigger load, such as a lamp or a fan.

## What a relay does

The controller turns the relay coil on or off. The relay's contacts then open or close the load circuit. The control side and the load side are separate, which is what lets a small board switch a large device.

## Safety rules

Mains voltage can cause serious injury. Follow these rules:

1. **Disconnect the power before wiring.** Never work on a live circuit.
2. **Use a relay rated for the load.** Check the voltage and current on the relay body against your device.
3. **Use proper insulation and enclosures.** Keep mains wiring away from low-voltage parts and inside a closed box.
4. **Use correct wire sizes and secure connections.** Loose connections get hot.
5. **Add a fuse or protection** on the mains side.
6. **Test with a low-voltage load first,** such as a small DC lamp, before connecting mains.
7. **If you are unsure, ask.** We advise on the plan before you build.

## Common problems

- **The relay clicks but the load does not switch.** Check the load wiring and the contact terminals you used.
- **The board resets when the relay switches.** Give the relay its own supply and join the grounds.
- **The relay stays on after a restart.** Check the code for the state set at start-up.

For Wi-Fi control, see [ESP8266 vs ESP32](/blog/esp8266-vs-esp32-which-board-nepal). We also offer [automation projects](/robotics-projects/automation-projects) and [smart home projects](/robotics-projects/smart-home-projects).`,
    faqs: [
      { question: 'Can an Arduino switch mains power directly?', answer: 'Not directly. Use a relay module rated for the load, with safe wiring, an enclosure and protection.' },
      { question: 'Why does my relay click but the lamp stays off?', answer: 'The load is probably wired to the wrong terminals, or the supply to the load is not connected.' }
    ]
  }
];
