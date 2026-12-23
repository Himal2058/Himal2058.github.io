import type { BlogPost } from './blogs';

/**
 * Guides written from the Search Console export of 16 Dec 2026 (last 28 days):
 * motor driver and Arduino queries, cracked display queries and the many
 * "battery mah" queries. Product facts are limited to what the shop supplies
 * (motor drivers, stepper motor drivers and other electronic components, on
 * request). No prices or stock levels are stated: readers are told to ask.
 * Driver ratings are the commonly published figures; each guide tells the
 * reader to confirm them on the datasheet of the module they buy.
 */
const common = {
  intent: 'Informational',
  isPillar: false,
  publishedDate: '2026-12-16'
};

export const searchDemandPosts: BlogPost[] = [
  {
    ...common,
    id: 'demand-guide-1',
    title: 'Stepper Motor Driver Guide: A4988, DRV8825, TB6600 and TMC2209',
    h1: 'Stepper motor drivers: A4988 vs DRV8825 vs TB6600 vs TMC2209',
    slug: 'stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal',
    cluster: 'projects',
    primaryQuery: 'stepper motor driver',
    secondaryQueries: ['a4988 vs drv8825', 'tb6600 stepper driver', 'stepper motor driver arduino', 'nema 17 driver', 'stepper motor driver nepal', 'tmc2209 vs a4988', 'tb6600 vs tmc2209', 'motor driver', 'stepper motor driver'],
    targetAudience: 'Students and makers in Nepal building a CNC, 3D printer, camera slider or any project with a stepper motor.',
    problemSolved: 'Explains what a stepper driver does, compares the common driver modules and shows how to match one to a motor, with the wiring and current-limit steps that stop burnt drivers.',
    parentClusterUrl: '/robotics-parts',
    relatedClusterSlugs: [],
    outline: ['What a stepper driver does', 'Driver comparison', 'Match the driver to the motor', 'Wiring an Arduino', 'Mistakes that burn drivers', 'Where to get one'],
    readTime: '7 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'Stepper Motor Driver: TB6600 vs TMC2209 vs A4988',
    seoDescription: 'TB6600 vs TMC2209: which stepper motor driver to buy? Compare TB6600, TMC2209, A4988 and DRV8825 by current and voltage. Available on request in Itahari.',
    image: '/images/arduino-learning-board.webp',
    excerpt: 'A stepper motor cannot run from an Arduino pin. Here is how the common driver modules differ and how to pick the right one for your motor.',
    content: `A stepper motor moves in small, exact steps, which is why it is used in 3D printers, CNC machines and camera sliders. It cannot be connected straight to an Arduino. A **stepper motor driver** sits in between: the Arduino sends it two simple signals and the driver switches the motor coils with the correct current.

## TB6600 vs TMC2209: which one?

The **TB6600** is a larger boxed driver of about 4 A, suited to bigger motors such as NEMA 23 and small CNC routers. The **TMC2209** is a small module of about 2 A RMS that is very quiet, suited to 3D printers and NEMA 17 motors. Choose the TB6600 for current and long wires, and the TMC2209 for quiet small machines.

## What a stepper driver does

Most driver modules need only two control signals. **STEP** moves the motor one step each time it receives a pulse. **DIR** sets the direction. Many drivers also have an **EN** pin to switch the motor off, and **MS1, MS2 and MS3** pins that set microstepping, which splits each full step into smaller steps for smoother, quieter movement.

A common NEMA 17 motor turns 1.8 degrees per full step, so 200 steps make one turn. With 1/16 microstepping the same motor takes 3,200 pulses per turn.

## Driver comparison

These are the commonly published figures. Always confirm the exact rating on the datasheet or label of the module you buy, because clone boards differ.

| Driver | Motor supply | Current | Microstepping | Best for |
| --- | --- | --- | --- | --- |
| A4988 | about 8 to 35 V | about 1 A per coil without a heat sink, up to 2 A with good cooling | up to 1/16 | Learning, small 3D printers, low-cost builds |
| DRV8825 | about 8.2 to 45 V | about 1.5 A per coil without a heat sink, up to 2.2 A with cooling | up to 1/32 | Smoother movement and a little more current than the A4988 |
| TMC2209 | about 4.75 to 29 V | about 2 A RMS | up to 1/256 interpolated | Very quiet 3D printers and machines |
| TB6600 | about 9 to 40 V | about 4 A | up to 1/32 | Larger motors such as NEMA 23 and small CNC routers |

The A4988, DRV8825 and TMC2209 are small modules that plug into a breadboard or a controller shield. The TB6600 is a larger boxed driver with screw terminals and switches for current and microstepping, which suits heavier motors and longer wires.

## Match the driver to the motor

1. **Read the motor current.** The label shows the rated current per phase, for example 1.5 A. The driver must be able to supply that, ideally with some room to spare.
2. **Check the voltage.** A higher supply voltage lets the motor reach higher speed. Stay inside the driver's supply range.
3. **Set the current limit.** Small modules have a tiny potentiometer that sets the maximum motor current through a reference voltage. The formula depends on the sense resistor on your board, so use the one printed for your module. Set it to the motor's rating or a little below, not above.
4. **Add cooling for higher current.** A small heat sink and airflow help the A4988 and DRV8825 near their limits.

As a rule of thumb, a NEMA 17 motor rated around 1.5 A or less suits an A4988, DRV8825 or TMC2209. A bigger NEMA 23 motor rated at several amps needs a TB6600 or a similar higher-current driver.

## Wiring an Arduino

1. Connect the driver **GND** and the Arduino **GND** together.
2. Connect the driver **STEP** pin to a digital pin, such as D3, and **DIR** to another, such as D4.
3. On small modules, join **RESET and SLEEP** together so the driver is enabled, and connect **VDD** to the Arduino 5 V.
4. Connect the two coils of the motor to the driver outputs. Use a multimeter to find which wires form a coil if the colours are unknown: wires of the same coil show a low resistance between them.
5. Connect a separate motor supply to **VMOT and GND**, and place a capacitor of about 100 microfarads across the motor supply, close to the driver.
6. In your sketch, set DIR high or low, then send repeated short pulses to STEP. The shorter the pause between pulses, the faster the motor turns.

## Mistakes that burn drivers

- **Unplugging the motor while the power is on.** This can destroy the driver. Switch off first.
- **Reversing the power supply.** Check the polarity before you connect.
- **Skipping the capacitor.** Voltage spikes on the supply can damage small modules.
- **Setting the current limit too high.** The motor and driver both overheat.
- **Powering the motor from the Arduino.** Use a separate supply that suits the motor.

If you also need to run ordinary DC motors, read our [motor driver basics](/blog/motor-driver-basics-arduino-nepal) and the guide on [how to choose a motor driver](/blog/how-to-choose-motor-driver-nepal).

## Where to get a stepper driver in Itahari

Himal Electronics supplies motor drivers, stepper motor drivers and other electronic components for students and makers. Stock changes, so message the driver type and the motor model or its current rating, and we confirm availability and price before you travel to Sundarharaincha near Itahari. See the full list on our [robotics parts page](/robotics-parts).`,
    faqs: [
      { question: 'TB6600 vs TMC2209: which is better?', answer: 'The TB6600 handles more current (about 4 A) for bigger motors. The TMC2209 is smaller and much quieter at about 2 A RMS. Match the driver to your motor current.' },
      { question: 'Which stepper motor driver is best for a beginner?', answer: 'The A4988 is the usual starting point because it is simple, low cost and well documented. The DRV8825 gives a little more current and finer microstepping, and the TMC2209 is much quieter.' },
      { question: 'What is the difference between A4988 and DRV8825?', answer: 'The DRV8825 accepts a higher supply voltage, supplies more current and microsteps down to 1/32, while the A4988 stops at 1/16. They have different current-limit formulas, so do not copy the setting from one to the other.' },
      { question: 'Which driver should I use for a NEMA 23 motor?', answer: 'A NEMA 23 motor often needs several amps per phase, which is beyond the small modules. A TB6600 or another higher-current driver is the usual choice. Check the motor label first.' },
      { question: 'Do you supply stepper motor drivers in Itahari?', answer: 'Yes. We supply stepper motor drivers, motor drivers and other electronic components on request. Message the part and quantity on WhatsApp and we confirm availability and price.' }
    ]
  },
  {
    ...common,
    id: 'demand-guide-2',
    title: 'How to Choose a Motor Driver: L298N, L293D, TB6612 and BTS7960',
    h1: 'How to choose a motor driver for your project',
    slug: 'how-to-choose-motor-driver-nepal',
    cluster: 'projects',
    primaryQuery: 'motor driver',
    secondaryQueries: ['best motor driver for arduino', 'l298n vs l293d', 'tb6612 vs l298n', 'bts7960 motor driver', 'dc motor driver nepal', 'motor driver module', 'motor driver', 'what is a motor driver', 'motor driver module'],
    targetAudience: 'Students and makers choosing a motor driver for robots, cars and DIY machines.',
    problemSolved: 'Compares the common DC motor driver modules by current and voltage so the reader can match one to their motor and avoid overheating or underpowered builds.',
    parentClusterUrl: '/robotics-parts',
    relatedClusterSlugs: [],
    outline: ['Start with the motor', 'Driver comparison', 'Which driver for which project', 'Other motor types', 'Where to get one'],
    readTime: '6 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'Motor Driver: How to Choose L298N, L293D or BTS7960',
    seoDescription: 'What is a motor driver and which one to choose? Compare L298N, L293D, TB6612 and BTS7960 motor driver modules by current and voltage. Available in Itahari.',
    image: '/images/electronics-learning-kit.webp',
    excerpt: 'The right motor driver depends on the motor current, not on the price. Compare the common modules and pick one that will not overheat.',
    content: `A motor driver lets a small controller run a motor that needs far more current than a pin can give. Choosing the wrong one is the most common reason a robot stutters, resets or burns a module. This guide helps you choose by looking at the motor first.

## What is a motor driver?

A motor driver is a module between a controller such as an Arduino and a motor. The controller gives a small signal; the driver switches the larger current the motor needs. Pick the driver by the motor's voltage and stall current.

## Start with the motor

Before comparing drivers, find three numbers for your motor, from its label or datasheet:

1. **Voltage.** The supply the motor is designed for, such as 6 V or 12 V.
2. **Running current.** What it draws under normal load.
3. **Stall current.** What it draws when the shaft is blocked. This can be several times the running current, and it is the number that kills undersized drivers.

If the label does not give the current, measure it with a multimeter in series with the supply, or ask us. A driver should be rated above the motor's stall current, or you need to be sure the motor will never stall.

## Driver comparison

These are the commonly published figures for popular modules. Confirm the rating on the module you buy, because clone boards vary.

| Driver | Motors | Voltage range | Current per channel | Notes |
| --- | --- | --- | --- | --- |
| L293D | 2 DC motors | about 4.5 to 36 V | about 0.6 A | Small and cheap, for toy-size motors. Common on motor shields |
| L298N | 2 DC motors or 1 stepper | about 5 to 46 V | about 2 A | Easy to find and good for learning, but drops about 2 V as heat and needs a heat sink |
| TB6612FNG | 2 DC motors | about 4.5 to 13.5 V | about 1.2 A continuous | More efficient than the L298N, smaller and cooler, good for battery robots |
| BTS7960 | 1 big DC motor | about 6 to 27 V | tens of amps on the chip, less in practice | For large motors, wheelchairs, scooters and strong robots. Needs good wiring and cooling |

## Which driver for which project

- **Small line-following or obstacle robot with two gear motors:** TB6612 or L298N. The TB6612 saves battery; the L298N is the most common in tutorials. See our [line-following robot guide](/blog/line-following-robot-parts-and-logic-nepal).
- **Toy car, light motors and learning:** L293D or L298N.
- **Heavy robot, winch, wiper motor or large DC motor:** BTS7960 or a similar high-current driver. One module drives one motor, so a two-wheel robot needs two.
- **Machine with a stepper motor:** a dedicated stepper driver, not a DC driver. Read our [stepper motor driver guide](/blog/stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal).

## Other motor types

- **Servo motors** have their own driver inside. Connect the signal wire to a PWM pin and power the servo from a suitable supply.
- **Brushless motors** need a speed controller made for brushless motors, called an ESC. A normal H-bridge module does not work.
- **A relay** only switches a motor on or off. It cannot change the speed or reverse the motor smoothly.

## Power and wiring rules

Whichever driver you pick, power the motors from their own battery or supply, join all grounds together, and add a heat sink if the chip gets hot. The full rules are in our [motor driver basics](/blog/motor-driver-basics-arduino-nepal) guide.

## Where to get a motor driver in Itahari

Himal Electronics supplies motor drivers, stepper motor drivers, motors and other electronic components for students and makers. Send us the motor voltage and current, or a photo of its label, and we suggest a driver that fits. We confirm availability and price before you travel to Sundarharaincha near Itahari. Browse the range on the [robotics parts page](/robotics-parts).`,
    faqs: [
      { question: 'What is a motor driver?', answer: 'A module that lets a small controller switch the higher current a motor needs, and usually also set its direction and speed.' },
      { question: 'Which motor driver is best for Arduino?', answer: 'It depends on the motor. The L298N and TB6612 suit small robots with two motors, the L293D suits very light motors, and the BTS7960 suits large high-current motors.' },
      { question: 'Is the TB6612 better than the L298N?', answer: 'The TB6612 is smaller and wastes less power as heat, so it is better for battery robots. The L298N supports a higher voltage and a little more current but gets hot.' },
      { question: 'Can I run a motor without a driver?', answer: 'Not safely from a controller pin. A pin cannot supply the current and the motor can damage the board. Use a driver module or a suitable switch.' },
      { question: 'Do you sell motor drivers in Itahari?', answer: 'Yes. We supply motor drivers and other electronic components on request. Message the motor details on WhatsApp and we confirm availability and price.' }
    ]
  },
  {
    ...common,
    id: 'demand-guide-3',
    title: 'Where to Connect SDA and SCL on Arduino Uno, Nano, Mega and ESP32',
    h1: 'Where to connect SDA and SCL on Arduino and ESP32',
    slug: 'arduino-sda-scl-pins-uno-nano-mega-esp32',
    cluster: 'projects',
    primaryQuery: 'where to connect sda and scl in arduino',
    secondaryQueries: ['arduino sda scl pins', 'arduino uno i2c pins', 'esp32 i2c pins', 'arduino nano sda scl', 'arduino mega sda scl', 'i2c pull up resistor arduino', 'arduino nano sda scl', 'sda and scl pins', 'arduino uno sda and scl pins', 'scl pin arduino', 'lcd sda scl pin', 'where to connect sda and scl in arduino'],
    targetAudience: 'Beginners wiring an I2C display, sensor or clock module to an Arduino or ESP board.',
    problemSolved: 'Gives the SDA and SCL pin for each common board, the I2C address of common modules and the checks to run when a device is not found.',
    parentClusterUrl: '/robotics-parts',
    relatedClusterSlugs: [],
    outline: ['Pin table', 'Wiring an I2C module', 'Voltage warning', 'Common I2C addresses', 'Device not found', 'Parts'],
    readTime: '5 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'Arduino Nano SDA and SCL Pins (A4, A5), Uno, Mega, ESP32',
    seoDescription: 'Where to connect SDA and SCL in Arduino: Nano and Uno use A4 and A5, Mega 20 and 21, ESP32 GPIO 21 and 22. Pin table and LCD wiring tips.',
    image: '/images/oscilloscope-motherboard-testing.webp',
    excerpt: 'SDA and SCL are fixed pins on each board. Here is the pin for Uno, Nano, Mega, ESP8266 and ESP32, and what to do when nothing responds.',
    content: `**Quick answer:** on the **Arduino Nano** and **Uno**, **SDA is pin A4** and **SCL is pin A5**. On the Arduino Mega they are pins 20 and 21. On the ESP32 they are GPIO 21 (SDA) and GPIO 22 (SCL). For an I2C LCD, connect the SDA and SCL pins of the LCD backpack to these same pins.

I2C uses just two signal wires, **SDA** for data and **SCL** for the clock, so many modules share the same two pins. The catch is that each board has its own fixed SDA and SCL pins. You cannot move them to other pins on most Arduino boards.

## SDA and SCL pins by board

| Board | SDA | SCL |
| --- | --- | --- |
| Arduino Uno | A4 | A5 |
| Arduino Nano | A4 | A5 |
| Arduino Mega 2560 | 20 | 21 |
| Arduino Leonardo and Pro Micro | 2 | 3 |
| ESP32 (default) | GPIO 21 | GPIO 22 |
| NodeMCU ESP8266 | D2 (GPIO 4) | D1 (GPIO 5) |

On the Uno R3, there are also two extra header pins marked SDA and SCL near the AREF pin. They are the same signals as A4 and A5. On the ESP32 the I2C pins can be changed in code, but GPIO 21 and 22 are the default and the easiest to follow in tutorials.

## Arduino Nano SDA and SCL pins

The Nano has no separate SDA and SCL labels on its header. Use **A4 for SDA** and **A5 for SCL**. These two analog pins cannot be used as analog inputs while an I2C device is connected to them.

## LCD SDA SCL pin connection

An I2C LCD has four pins: GND, VCC, SDA and SCL. Join SDA to A4 and SCL to A5 on a Nano or Uno. Full steps are in our [Arduino I2C LCD wiring guide](/blog/arduino-i2c-lcd-wiring-guide-nepal).

## Wiring an I2C module

Every I2C module needs four connections:

1. **VCC** to the supply the module is rated for, usually 5 V or 3.3 V.
2. **GND** to GND.
3. **SDA** to the board's SDA pin from the table.
4. **SCL** to the board's SCL pin.

Keep SDA with SDA and SCL with SCL. Do not cross them. If you are connecting an LCD, the full steps are in our [Arduino I2C LCD wiring guide](/blog/arduino-i2c-lcd-wiring-guide-nepal).

## Voltage warning

The Uno, Nano and Mega work at 5 V. The ESP32 and ESP8266 work at 3.3 V, and their pins are not designed for 5 V. Connect a 3.3 V module directly to an ESP board. If a module is 5 V only, use a level shifter. Not sure which board suits your project? Read [ESP8266 vs ESP32](/blog/esp8266-vs-esp32-which-board-nepal).

## Pull-up resistors

I2C needs pull-up resistors on SDA and SCL, commonly around 4.7 kilo-ohms. Most ready-made modules, such as LCD backpacks and OLED boards, already include them. If you connect a bare chip, or the bus is long, add them yourself. The Arduino also has weak internal pull-ups on its I2C pins that help for short wires.

## Common I2C addresses

Every device on the bus has an address. Typical values are:

- **16x2 or 20x4 LCD backpack:** 0x27 or 0x3F.
- **0.96 inch OLED display:** 0x3C.
- **DS3231 real-time clock:** 0x68.
- **MPU6050 motion sensor:** 0x68, or 0x69 when its address pin is set high.
- **BMP280 pressure sensor:** 0x76 or 0x77.

Two devices on one bus cannot share the same address, so a clock and a motion sensor that both use 0x68 need a changed address on one of them.

## Device not found

1. **Run an I2C scanner sketch.** It prints every address it finds in the serial monitor. If nothing appears, the wiring or the power is the problem.
2. **Check SDA and SCL are not swapped.**
3. **Check the supply voltage** and that the grounds are common.
4. **Shorten the wires** and remove other modules to test one at a time.
5. **Try another module.** Low-cost boards sometimes arrive faulty.

## Parts for your build

Himal Electronics supplies Arduino-type boards, ESP boards, I2C displays, sensors, jumper wires and other electronic components on request. Message what you need and we confirm availability and price. See the [robotics parts page](/robotics-parts), or ask about [Arduino and robotics project help](/blog/arduino-robotics-school-project-help-nepal).

**Need help?** Himal Electronics, Sundarharaincha near Itahari: Arduino boards, I2C displays, sensors and jumper wires are available on request. See the [robotics parts page](/robotics-parts) or message us on WhatsApp. Call or WhatsApp us on the buttons below.
`,
    faqs: [
      { question: 'Which pins are SDA and SCL on the Arduino Nano?', answer: 'SDA is A4 and SCL is A5, the same as the Arduino Uno.' },
      { question: 'Where do I connect SDA and SCL in Arduino?', answer: 'Connect the module SDA to the board SDA pin and SCL to SCL: A4 and A5 on Uno and Nano, pins 20 and 21 on Mega, GPIO 21 and 22 on ESP32.' },
      { question: 'Where do I connect SDA and SCL on an Arduino Uno?', answer: 'SDA goes to A4 and SCL goes to A5. The Uno R3 also has two header pins marked SDA and SCL next to the AREF pin, which are the same signals.' },
      { question: 'What are the I2C pins on an ESP32?', answer: 'By default SDA is GPIO 21 and SCL is GPIO 22. The ESP32 lets you assign other pins in code.' },
      { question: 'Can I connect many I2C devices to the same two pins?', answer: 'Yes, as long as each device has a different address. Use an I2C scanner sketch to list the addresses on the bus.' },
      { question: 'Do I need pull-up resistors for I2C?', answer: 'Yes, but most ready-made modules already have them. Add roughly 4.7 kilo-ohm resistors to SDA and SCL when you use a bare chip or a long bus.' }
    ]
  },
  {
    ...common,
    id: 'demand-guide-4',
    title: 'Electronic Project Ideas for Students in Nepal (With Parts List)',
    h1: 'Electronic project ideas for students in Nepal, with parts lists',
    slug: 'electronic-project-ideas-nepal-students',
    cluster: 'projects',
    primaryQuery: 'electronic project in nepal',
    secondaryQueries: ['electronics project ideas for students', 'arduino project ideas nepal', 'school science project electronics nepal', 'diy electronics projects', 'engineering project ideas nepal'],
    targetAudience: 'School, plus-two and college students in Nepal who need an electronics or Arduino project and want to know which parts to buy.',
    problemSolved: 'Lists project ideas by difficulty with the parts each one needs, so students can plan and ask for the right components.',
    parentClusterUrl: '/robotics-parts',
    relatedClusterSlugs: [],
    outline: ['Beginner projects', 'Intermediate projects', 'Advanced projects', 'How to plan the parts', 'Where to get parts'],
    readTime: '6 min read',
    seoTitle: 'Electronic Project Ideas for Students in Nepal + Parts',
    seoDescription: 'Electronic and Arduino project ideas for students in Nepal, sorted by difficulty with the parts each one needs. Components available on request in Itahari.',
    image: '/images/electronics-learning-kit.webp',
    excerpt: 'Pick a project that matches your level, then list the parts before you buy. These ideas come with the components each one needs.',
    content: `A good project is small enough to finish and clear enough to explain. These ideas are sorted by difficulty. Each lists the main parts, so you can send one message to a supplier instead of travelling twice.

## Beginner projects

- **Automatic night light.** An LDR (light sensor), a transistor or a controller board, an LED or a small lamp and a resistor. The light switches on when the room gets dark.
- **LED chaser or traffic light.** A controller board, several LEDs with resistors and a breadboard with jumper wires.
- **Temperature display.** A temperature sensor, a controller board and a 16x2 I2C LCD. Wiring help is in our [Arduino I2C LCD guide](/blog/arduino-i2c-lcd-wiring-guide-nepal) and the [SDA and SCL pin guide](/blog/arduino-sda-scl-pins-uno-nano-mega-esp32).
- **Door alarm.** A magnetic reed switch, a buzzer and a controller board or simple transistor circuit.

## Intermediate projects

- **Obstacle-avoiding robot.** A controller board, an ultrasonic distance sensor, a servo motor, two DC gear motors, a motor driver, a chassis with wheels and a battery pack. The [motor driver choice guide](/blog/how-to-choose-motor-driver-nepal) explains the driver.
- **Line-following robot.** Infrared line sensors, two gear motors, a motor driver, a chassis and batteries. See the [line-following robot guide](/blog/line-following-robot-parts-and-logic-nepal).
- **Automatic plant watering.** A soil moisture sensor, a small water pump, a relay module or driver and a controller board.
- **Water tank level alarm.** Level sensors or an ultrasonic sensor, a buzzer and a controller board.
- **Bluetooth controlled car.** A Bluetooth module, a controller board, a motor driver and two motors.

## Advanced projects

- **Wi-Fi home switch.** An ESP8266 or ESP32 board and relay modules, with attention to mains safety. Read the [relay safety basics](/blog/relay-home-automation-safety-basics-nepal) first, and compare boards in [ESP8266 vs ESP32](/blog/esp8266-vs-esp32-which-board-nepal).
- **Small CNC plotter or camera slider.** Stepper motors, stepper motor drivers, a controller board, a power supply and a frame. Start with the [stepper driver guide](/blog/stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal).
- **Data logger.** A controller board, a real-time clock module, a memory card module and sensors.

## How to plan the parts

1. **Draw a block diagram.** Boxes for the controller, the sensors, the outputs and the power supply.
2. **List every part and its voltage.** A 3.3 V board and a 5 V module need care.
3. **Plan the power.** Motors and relays need their own supply, not the controller's 5 V pin.
4. **Buy a few spare small parts.** Resistors, LEDs and jumper wires are easy to lose.
5. **Test one block at a time** before joining them.

## Where to get the parts in Itahari

Himal Electronics supplies motor drivers, stepper motor drivers, boards, sensors, modules, motors, batteries and other electronic components for students and makers. Send your project name and the parts list on WhatsApp and we confirm what is available, what we can source and the price before you travel to Sundarharaincha near Itahari. See the [robotics parts page](/robotics-parts), or read how we help with [Arduino and robotics school projects](/blog/arduino-robotics-school-project-help-nepal).`,
    faqs: [
      { question: 'What is an easy electronics project for a school student in Nepal?', answer: 'An automatic night light, an LED traffic light or a temperature display are good first projects. They use few parts and teach the basics of sensors and outputs.' },
      { question: 'Which parts do I need for an Arduino robot?', answer: 'A controller board, two gear motors, a motor driver, a chassis with wheels, a battery pack and one or more sensors such as an ultrasonic or line sensor.' },
      { question: 'Can I get all the parts for my project in one place?', answer: 'Send us your parts list. We supply electronic components, motor drivers and stepper motor drivers, and we confirm what is in stock and what we can source.' },
      { question: 'Do you help with project planning?', answer: 'Yes. Tell us the project and your level, and we suggest parts that work together. See our robotics project help page.' }
    ]
  },
  {
    ...common,
    id: 'demand-guide-5',
    title: 'Cracked Phone Display: Can You Keep Using It? What to Do Next',
    h1: 'Cracked phone display: keep using it or repair it?',
    slug: 'cracked-phone-display-keep-using-or-repair-nepal',
    cluster: 'mobile-repair',
    primaryQuery: 'display crack',
    secondaryQueries: ['cracked display', 'phone display crack', 'mobile display crack', 'crack display', 'broken mobile screen', 'is it safe to use a cracked phone screen'],
    targetAudience: 'Phone owners in Nepal whose screen has just cracked and who want to know what is safe and what to do next.',
    problemSolved: 'Explains what to do in the first hour after a crack, which cracks are only glass and which damage the display, and when to repair.',
    parentClusterUrl: '/mobile-repair/screen-replacement',
    relatedClusterSlugs: ['screen-replacement'],
    outline: ['What to do first', 'Glass crack or display damage', 'Is it safe to use', 'What not to do', 'Repair or replace'],
    readTime: '5 min read',
    seoTitle: 'Cracked Phone Display: Safe to Use? What to Do Next',
    seoDescription: 'Phone display cracked? Learn if it is safe to use, whether it is glass or display damage and when to repair. Screen replacement in Morang near Itahari.',
    image: '/images/phone-screen-cracked.webp',
    excerpt: 'A cracked display gets worse with every drop and every pocket. Here is what to do first and how to tell glass damage from display damage.',
    content: `A cracked display is stressful, but the first hour matters. What you do now can keep the repair small and your data safe.

## What to do first

1. **Back up if the phone still works.** Copy photos and contacts to your account or another device, because a failing display can stop responding later.
2. **Stop pressing the crack.** Pressure spreads the damage and can cut your finger.
3. **Cover the screen with clear tape or a screen protector** to hold loose glass.
4. **Turn the phone off** if you see lines, black patches or colour bleeding, or if it feels hot.
5. **Keep it dry.** A crack lets moisture in, so avoid rain and wet hands.

## Glass crack or display damage

Not every crack means the same repair.

- **Glass only.** Fine hairline cracks while the picture is clear, and the touch works everywhere. The layer on top is damaged, but the panel below may be working.
- **Display damage.** Coloured or black lines, dark spots or blotches that grow, flickering, an image that fades, or touch that works only in part. The panel itself is damaged and the display must be replaced.
- **Both.** Many drops cause both, because the impact that breaks the glass also damages the panel.

A technician can check this in a few minutes. On many modern phones the glass and the panel are one part, so a crack often means a full display replacement. For the reasons behind the price, read our guide to [cracked screen repair cost in Nepal](/blog/phone-screen-repair-cost-nepal) and the comparison of [original and aftermarket screens](/blog/original-vs-aftermarket-phone-screen-nepal).

## Is it safe to use a cracked screen

For a short time, with care, it can be. Over days it is not a good idea:

- Glass chips can cut your fingers and face.
- Dust and moisture enter through the crack and damage the panel and the board.
- Cracks grow with every knock, so a cheap repair becomes an expensive one.
- Touch problems can cause accidental calls and payments.

If you must use the phone for a few days, add tape or a protector and keep it out of your pocket with keys.

## What not to do

- Do not press on the glass to see if it moves.
- Do not charge a phone that has liquid under the screen or a hot display.
- Do not try to open the phone without tools and experience, because the battery and flex cables are easy to damage.
- Do not pay for a repair before the price and the part type are explained.

## Repair or replace

Compare the repair price with the value of the phone. For most phones in regular use, a screen repair costs far less than a new phone. Himal Electronics replaces cracked and broken displays at our workshop in Sundarharaincha, near Itahari, and screen replacement is quoted in the range of about रू 1,800 to रू 14,500 depending on the model and panel type. Check the [repair price page](/repair-price) for the current range, read about our [screen replacement service](/mobile-repair/screen-replacement), and message the model and a photo for a quote before you visit.`,
    faqs: [
      { question: 'Can I use a phone with a cracked display?', answer: 'For a short time, carefully, with tape or a protector over the crack. Over days the crack grows, dust and moisture get in and the repair becomes more expensive.' },
      { question: 'Is a cracked screen only the glass or the display?', answer: 'It depends on the model and the damage. If the picture has lines, black spots or touch problems, the display panel is damaged. On many phones the glass and panel are one part, so a crack means a display replacement.' },
      { question: 'How much does a cracked display repair cost in Nepal?', answer: 'Screen replacement at our workshop starts from about रू 1,800 and can reach about रू 14,500 for some models. The exact price depends on the phone and the panel type, so send the model for a quote.' },
      { question: 'Should I back up my phone before the repair?', answer: 'Yes, if the phone still turns on and responds. Copy photos and contacts first, because we cannot promise data stays untouched in every repair.' }
    ]
  },
  {
    ...common,
    id: 'demand-guide-6',
    title: 'What Is mAh in a Phone Battery? Is a Higher mAh Battery Better?',
    h1: 'What is mAh in a phone battery, and is higher mAh better?',
    slug: 'what-is-mah-phone-battery-higher-mah-better',
    cluster: 'mobile-phones',
    primaryQuery: 'battery mah',
    secondaryQueries: ['mah battery', 'phone mah', 'mobile battery mah', 'higher mah battery in phone', 'phone battery capacity', 'how many mah is good for a phone', 'what does mah mean', 'is higher mah better', 'can i replace my phone battery with a higher mah', 'mah battery', 'what is mah in battery', 'phone mah'],
    targetAudience: 'Phone buyers in Nepal who see a mAh number on a phone listing and want to know what it means and how much they need.',
    problemSolved: 'Gives a plain definition of mAh, a quick answer on how many mAh is good, and when a higher number does not help.',
    parentClusterUrl: '/mobile-phones',
    relatedClusterSlugs: ['power-banks'],
    outline: ['mAh in one line', 'How many mAh is good', 'Is higher mAh better', 'When a bigger number does not help', 'Check your battery'],
    readTime: '4 min read',
    updatedDate: '2026-12-23',
    seoTitle: 'Is Higher mAh Better? Can You Swap Your Phone Battery?',
    seoDescription: 'What phone battery mAh means, is higher mAh better, and can you replace your phone battery with a higher mAh one. Safe advice for buyers in Nepal.',
    image: '/images/power-bank-compact.webp',
    excerpt: 'mAh tells you the size of the battery, not the hours it lasts. Here is a quick answer on what it means and how many mAh you need.',
    content: `**mAh** stands for milliampere-hour. It is the size of a phone battery: how much charge it can hold. A 5,000 mAh battery holds more than a 4,000 mAh one, the way a bigger tank holds more fuel.

## mAh in one line

mAh is capacity, not battery life. How many hours the phone lasts depends on how fast the phone uses that charge. A bright screen, a fast processor and weak signal use it faster.

## How many mAh is good for a phone

These are rough guides for phones sold today:

| Your use | Capacity to look for |
| --- | --- |
| Light use: calls, messages, some browsing | about 4,000 to 5,000 mAh |
| Daily use: social media, video, maps | about 5,000 to 6,000 mAh |
| Heavy use: gaming, hotspot, long days away from a charger | 6,000 mAh or more |

The full breakdown by phone type is in our guide to [average smartphone battery capacity](/blog/smartphone-battery-capacity-mah-explained).

## Is a higher mAh battery better

Usually yes, if the rest of the phone is similar. More capacity means more hours between charges. But:

- **The screen and chip matter.** A 5,000 mAh phone with an efficient chip can outlast a 6,000 mAh phone with a power-hungry one.
- **Bigger batteries are heavier and thicker.**
- **Charging takes longer** at the same charging speed. Check the watts too, as explained in our [fast charging guide](/blog/fast-charging-watts-heat-battery-health-explained).
- **Old batteries lose capacity.** After a year or two of daily charging, a 6,000 mAh battery may hold noticeably less.

## Can I replace my phone battery with a higher mAh battery?

Usually it is best to fit a battery made for your exact model. A battery with a higher mAh number that is not made for the phone may not fit, may not match the phone's charging circuit and can run hot or swell. Some very cheap batteries also print a higher mAh number than they really hold. A correct replacement restores the original capacity. Ask us on WhatsApp with your model before you buy a battery.

## When a bigger number does not help

If your phone drains fast even though the label says a large battery, the cause is often an aged battery, an app running in the background or a damaged charger or port. Our [battery drain guide](/blog/phone-battery-drains-quickly-causes-fixes) lists the checks. A swollen battery is a safety problem, so read the [warning signs](/blog/swollen-phone-battery-warning-signs-nepal) and stop using the phone if the back is lifting.

## Turn mAh into hours

Divide the capacity by the average drain of your use. The method, with worked examples, is in [how many hours a 5000, 6000 or 6500 mAh battery lasts](/blog/how-many-hours-5000-6000-6500-mah-battery-last).

## If your battery is worn out

A new battery restores most of the original capacity. Himal Electronics replaces phone batteries at our workshop in Sundarharaincha near Itahari. See the [battery replacement service](/mobile-repair/battery-replacement), or read [what decides the replacement price](/blog/phone-battery-replacement-cost-nepal).

**Need help?** Himal Electronics, Sundarharaincha near Itahari: weak battery? See our [battery replacement service](/mobile-repair/battery-replacement). Call or WhatsApp us on the buttons below.
`,
    faqs: [
      { question: 'Can I replace my phone battery with a higher mAh battery?', answer: 'It is safest to use a battery made for your exact model. A different battery may not fit or match the charging circuit, and some cheap ones claim more mAh than they hold. Ask us on WhatsApp with your phone model.' },
      { question: 'Is higher mAh better?', answer: 'Usually yes, if the rest of the phone is similar, because it stores more charge. An efficient chip and screen, battery age and charging speed also matter.' },
      { question: 'What does mAh mean in a phone battery?', answer: 'mAh is milliampere-hour, a measure of how much charge the battery holds. It is the size of the battery, not the hours it lasts.' },
      { question: 'How many mAh is good for a phone?', answer: 'Around 5,000 mAh suits most users. Light users can manage with about 4,000 mAh, and heavy users should look at 6,000 mAh or more.' },
      { question: 'Is a higher mAh battery always better?', answer: 'Not always. A bigger battery helps, but an efficient chip and screen, battery age and charging speed all affect real battery life.' },
      { question: 'Can a phone with a 5,000 mAh battery last all day?', answer: 'For most people yes, with moderate use. Gaming, a bright screen and weak signal can drain it much faster.' }
    ]
  }
];
