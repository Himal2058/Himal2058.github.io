/**
 * Project services listed by the owner: Arduino, ESP, CNC making, 3D printing,
 * robotics, automation and smart home projects. Copy states only that the shop
 * helps with these; it does not quote prices, turnaround times or past
 * projects, and every page tells people to confirm scope and estimate first.
 */
export interface ProjectService {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  description: string;
  summary: string;
  intro: string;
  helps: string[];
  send: string[];
  faqs: { question: string; answer: string }[];
  guideSlugs: string[];
  image?: { src: string; alt: string; caption: string };
}

export const projectServices: ProjectService[] = [
  {
    slug: 'arduino-projects',
    title: 'Arduino projects',
    h1: 'Arduino project help in Itahari',
    seoTitle: 'Arduino Project Help in Itahari, Morang',
    description: 'Arduino project help for students and makers near Itahari: wiring, code, sensors, displays and relay control. Share your project and get the scope first.',
    summary: 'Wiring, code, sensors, displays and fault finding for Arduino builds.',
    intro: 'Arduino is the usual starting point for school, college and maker projects. We help you plan, wire, program and test an Arduino build, and fix one that is stuck.',
    helps: ['Choosing a board and parts for your idea', 'Wiring sensors, displays, motors and relays', 'Code that will not upload or behaves wrongly', 'Testing and fault finding when a build stops working', 'Preparing a project so you can explain how it works'],
    send: ['The project goal or assignment brief', 'Which Arduino board you have', 'A photo of the wiring', 'The code and the exact error', 'Your deadline'],
    faqs: [
      { question: 'Do you help with Arduino projects?', answer: 'Yes. Arduino projects are one of the services we offer. Send the goal, board and what is not working, and we confirm the scope and estimate before starting.' },
      { question: 'Can you help if my Arduino code will not upload?', answer: 'Send a photo of the board and cable, the board model and the exact error message. Many upload problems come from the wrong board or port setting, a charge-only cable or a missing driver.' },
      { question: 'Can I buy the parts from you too?', answer: 'We keep little in stock but can source robotics parts from other suppliers. See the robotics parts page and message the list so we can confirm what we can get.' }
    ],
    guideSlugs: ['arduino-i2c-lcd-wiring-guide-nepal', 'line-following-robot-parts-and-logic-nepal']
  },
  {
    slug: 'esp32-esp8266-projects',
    title: 'ESP32 and ESP8266 projects',
    h1: 'ESP32 and ESP8266 (NodeMCU) project help in Itahari',
    seoTitle: 'ESP32 and ESP8266 Project Help in Itahari',
    description: 'ESP32 and ESP8266 (NodeMCU) project help near Itahari: Wi-Fi switches, sensors and monitoring. Share your project and get the scope first.',
    summary: 'Wi-Fi projects on ESP32 and ESP8266 boards.',
    intro: 'ESP boards add Wi-Fi to a project at a low cost, which makes them popular for switches, sensors and monitoring. We help you choose, wire and program them.',
    helps: ['Choosing between ESP8266 and ESP32 for your project', 'Wi-Fi relay and switch control', 'Sensor readings sent to a phone or web page', 'Getting a board connected and flashed', 'Fixing boards that keep resetting or lose Wi-Fi'],
    send: ['What the project should do', 'The ESP board model', 'A photo of the wiring and power supply', 'The code and the serial monitor output', 'Your deadline'],
    faqs: [
      { question: 'Do you do ESP32 and ESP8266 projects?', answer: 'Yes. ESP projects are one of the services we offer. Share the goal and the board, and we confirm the scope and estimate first.' },
      { question: 'Which is better, ESP8266 or ESP32?', answer: 'The ESP8266 is simpler and cheaper and is enough for many Wi-Fi switch and sensor projects. The ESP32 has more pins and adds Bluetooth, so it suits bigger projects. Our ESP guide explains the difference.' },
      { question: 'My ESP board keeps restarting. What should I check?', answer: 'Check the power supply first. Weak USB cables and shared supplies are the most common cause. Send a photo of your wiring and the serial output for a closer look.' }
    ],
    guideSlugs: ['esp8266-vs-esp32-which-board-nepal', 'relay-home-automation-safety-basics-nepal']
  },
  {
    slug: 'cnc-making',
    title: 'CNC making',
    h1: 'CNC making and custom parts in Itahari',
    seoTitle: 'CNC Making in Itahari: Custom Parts and Projects',
    description: 'CNC making enquiries near Itahari for project parts, panels and prototypes. Send your design and requirements to confirm what can be done.',
    summary: 'Enquiries for CNC-made parts, panels and prototypes.',
    intro: 'CNC making cuts or carves a part from a digital design. We take CNC making enquiries for project parts, panels, enclosures and prototypes. Tell us what you need and we confirm what can be done.',
    helps: ['Discussing whether a part suits CNC making', 'Turning a drawing or sketch into a buildable design', 'Panels, enclosures and mounting parts for electronics projects', 'Prototypes and one-off parts', 'Advice on materials and finishes'],
    send: ['A drawing, sketch or design file', 'The material you want', 'Sizes and how many pieces', 'What the part is for', 'Your deadline'],
    faqs: [
      { question: 'Do you offer CNC making?', answer: 'Yes, CNC making is one of the services we offer. Send your design and requirements, and we confirm what can be done and the estimate before starting.' },
      { question: 'What files do I need?', answer: 'A clear drawing with sizes is enough to start the conversation. Send a design file if you have one. We tell you if it needs changes.' },
      { question: 'Can you make an enclosure for my electronics project?', answer: 'Send the board size, connectors and mounting points, and we discuss options for the enclosure.' }
    ],
    guideSlugs: ['cnc-making-basics-for-projects-nepal']
  },
  {
    slug: '3d-printing',
    title: '3D printing',
    h1: '3D printing for projects in Itahari',
    seoTitle: '3D Printing in Itahari for Projects and Prototypes',
    description: '3D printing enquiries near Itahari for prototypes, enclosures and project parts. Send your model or idea and confirm the details first.',
    summary: 'Enquiries for 3D-printed prototypes, enclosures and parts.',
    intro: '3D printing builds a part layer by layer from a digital model. We take 3D printing enquiries for prototypes, enclosures, brackets and project parts. Tell us what you want to make.',
    helps: ['Checking whether your idea suits 3D printing', 'Enclosures and brackets for electronics projects', 'Prototypes and one-off parts', 'Advice on strength, size and material choice', 'Fixing a model that will not print well'],
    send: ['A 3D model file or a sketch with sizes', 'What the part is for and where it will be used', 'How many pieces', 'Your deadline'],
    faqs: [
      { question: 'Do you offer 3D printing?', answer: 'Yes, 3D printing is one of the services we offer. Send your model or idea, and we confirm the details and estimate before starting.' },
      { question: 'Can you design the part for me?', answer: 'Send a sketch with sizes and what the part does. We tell you what we can help with.' },
      { question: 'Is a 3D-printed part strong enough for my project?', answer: 'It depends on the material and the shape. Tell us the load and where the part will be used, and we advise.' }
    ],
    guideSlugs: ['3d-printing-basics-for-student-projects-nepal']
  },
  {
    slug: 'robotics',
    title: 'Robotics projects',
    h1: 'Robotics project help in Itahari',
    seoTitle: 'Robotics Project Help in Itahari, Morang Nepal',
    description: 'Robotics project help near Itahari: line followers, obstacle avoiders and prototypes. Share your goal and get the scope and estimate first.',
    summary: 'Line followers, obstacle avoiders and other robotics builds.',
    intro: 'Robotics projects bring together a controller, sensors, motors and code. We help students and makers plan, build and debug robots and prototypes.',
    helps: ['Planning a robot and choosing parts', 'Motor drivers, motors and power', 'Sensors for line following and obstacle avoidance', 'Code and tuning so the robot behaves reliably', 'Fault finding on a robot that stopped working'],
    send: ['The robot goal or assignment', 'Controller board, sensors, motors and driver you have', 'Wiring photo and code', 'What happens when it fails', 'Your deadline'],
    faqs: [
      { question: 'Do you help with robotics projects?', answer: 'Yes. Robotics is one of the services we offer. Send the goal and the parts you have, and we confirm the scope and estimate first.' },
      { question: 'Can I get robotics parts from you?', answer: 'We keep little in stock but can source robotics parts from other suppliers. See the robotics parts page and message the list.' },
      { question: 'My robot moves but does not follow the line. What should I check?', answer: 'Check sensor height, sensor sensitivity, battery voltage and speed. Our line-following guide covers each one.' }
    ],
    guideSlugs: ['line-following-robot-parts-and-logic-nepal', 'motor-driver-basics-arduino-nepal']
  },
  {
    slug: 'automation-projects',
    title: 'Automation projects',
    h1: 'Electronics automation projects in Itahari',
    seoTitle: 'Automation Projects in Itahari: Sensors and Relays',
    description: 'Automation project help near Itahari: sensors, timers and relay control for homes, shops and farms. Share what you want to automate and get the scope first.',
    summary: 'Sensor, timer and relay control for homes and small businesses.',
    intro: 'Automation makes a device act on its own, for example switching on when a sensor reads a value or at a set time. We help you plan and build small automation projects with sensors, timers and relays.',
    helps: ['Deciding what to automate and what parts it needs', 'Sensor-triggered switching', 'Timers and scheduled control', 'Relay boards and safe control of mains devices', 'Testing the system before you rely on it'],
    send: ['What you want to automate', 'The device or load and its power rating', 'Where it will be installed', 'Whether you want phone or Wi-Fi control', 'Your deadline'],
    faqs: [
      { question: 'Do you do automation projects?', answer: 'Yes. Automation is one of the services we offer. Tell us what you want to automate, and we confirm the scope and estimate before starting.' },
      { question: 'Is it safe to control mains devices with a relay?', answer: 'It can be, if the relay is rated for the load and the wiring is done correctly. Mains voltage is dangerous. Our guide explains the basics, and we advise before you build.' },
      { question: 'Can automation be controlled from my phone?', answer: 'Yes, with a Wi-Fi board such as an ESP8266 or ESP32. Tell us what you want to control.' }
    ],
    guideSlugs: ['relay-home-automation-safety-basics-nepal', 'esp8266-vs-esp32-which-board-nepal']
  },
  {
    slug: 'smart-home-projects',
    title: 'Smart home projects',
    h1: 'Smart home projects and automation in Itahari',
    seoTitle: 'Smart Home Projects in Itahari, Himal Smart Home',
    description: 'Smart home projects near Itahari, including Himal Smart Home products and home automation. Share what you want to control and get the scope first from Himal.',
    summary: 'Himal Smart Home products and home automation projects.',
    intro: 'We offer Himal Smart Home products and home automation solutions. Tell us what you want to control, such as lights, fans or appliances, and we discuss what suits your home.',
    helps: ['Himal Smart Home controllers', 'Switch and relay control from a phone', 'Choosing between a ready-made product and a custom build', 'Planning the wiring safely', 'Support after installation'],
    send: ['What you want to control', 'How many switches or devices', 'Whether you want phone control', 'Your town and home type', 'Your timing'],
    faqs: [
      { question: 'What is Himal Smart Home?', answer: 'Himal Smart Home is our range of smart home products and home automation solutions. Ask us what suits your home, and we confirm details before you order.' },
      { question: 'Can you build a custom smart home controller?', answer: 'Smart home projects are one of the services we offer. Tell us what you want to control and we discuss the options.' },
      { question: 'Can I buy ready-made smart plugs and bulbs?', answer: 'Yes. See the smart home products page for plugs, bulbs and cameras from the shop.' }
    ],
    guideSlugs: ['relay-home-automation-safety-basics-nepal', 'esp8266-vs-esp32-which-board-nepal'],
    image: { src: '/images/shop/himal-smart-home-controller.webp', alt: 'Himal Smart Home controller unit from our workshop', caption: 'A Himal Smart Home controller from our workshop.' }
  }
];

export function getProjectServiceBySlug(slug: string) {
  return projectServices.find(s => s.slug === slug);
}
