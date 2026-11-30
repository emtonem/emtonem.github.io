// ============================================================
//  EDIT THIS FILE ONLY — everything on the site comes from here.
// ============================================================

const PORTFOLIO = {
  name: "Shugyla Aimyrzakyzy",
  shortName: "Shugyla",              // used in "Hi, I'm ___!"
  role: "Robotics & Mechatronics Student",
  tagline: "I design and build robots, combining mechanics, electronics and code to make machines that move, see and react.",
  location: "Almaty, Kazakhstan",
  university: "Kazakh-British Technical University",
  photo: "",                         // e.g. "assets/me.jpg" — leave "" to show initials
  cv: "",                            // e.g. "assets/cv.pdf" — leave "" to hide the CV button

  links: {
    email: "",                       // add a public email to enable the contact form
    github: "https://github.com/emtonem",
    linkedin: "",
    telegram: "",
  },

  typing: ["Robotics Engineer", "Mechatronics Student", "Maker", "Problem Solver"],

  about: [
    "I'm Shugyla, a Robotics and Mechatronics student at Kazakh-British Technical University (KBTU) in Almaty, Kazakhstan.",
    "I enjoy the full robot-building process: designing the mechanism in CAD, wiring the electronics, and programming the behaviour. My recent work includes RailCam, a rail-guided robot that inspects crops in a greenhouse, and EVE.",
    "I'm especially interested in agricultural robotics, motion control and computer vision.",
  ],

  stats: [
    { value: 2, label: "Robot projects" },
    { value: 7, label: "Hardware modules integrated" },
    { value: 10, label: "Tools & technologies" },
  ],

  // level: 0–100 — adjust these to match your real experience
  skills: [
    { group: "Programming", items: [
      { name: "Python", level: 75 },
      { name: "C / C++", level: 60 },
      { name: "Serial / UART & JSON protocols", level: 65 },
    ]},
    { group: "Embedded & Electronics", items: [
      { name: "Raspberry Pi", level: 75 },
      { name: "ESP32 / Arduino", level: 65 },
      { name: "Stepper motors & drivers", level: 75 },
      { name: "Servos & pan-tilt control", level: 70 },
    ]},
    { group: "Design & Tools", items: [
      { name: "Autodesk Fusion 360", level: 75 },
      { name: "3D printing", level: 65 },
      { name: "Git & GitHub", level: 60 },
    ]},
  ],

  // category is used by the filter buttons
  projects: [
    {
      title: "RailCam: Crop Inspection Robot",
      category: "Robotics",
      description: "A rail-guided greenhouse robot that patrols between crop rows, stops at inspection points and scans the plants with a pan-tilt camera, so no one has to walk every row.",
      tags: ["Raspberry Pi 5", "Python", "Stepper motor", "ESP32", "Fusion 360"],
      code: "https://github.com/emtonem",
      demo: "",
      image: "assets/railcam/assembly.png",
      // everything below appears in the "Details" pop-up
      details: {
        team: "Team project (3 students)",
        status: "Patrol cycle working; image capture and AI leaf analysis are the next phase",
        overview: "A carriage rides on V-groove wheels along an aluminium profile rail. A NEMA 17 stepper motor with a 44-tooth gear drives it through a TB6600 microstep driver. At each stop, a Waveshare 2-axis pan-tilt head with an IMX335 camera and LED light sweeps over the leaves. A Raspberry Pi 5 runs the whole patrol program.",
        highlights: [
          "Step pulses generated in software from Raspberry Pi 5 GPIO (lgpio) with busy-wait timing",
          "Acceleration ramp from 200 to 1100 steps/s, reaching full speed in about 0.2 s without missed steps",
          "Pan-tilt camera controlled with JSON commands over UART to the ESP32 driver board",
          "Motor released during scanning so the servos get the full power of the supply",
          "Camera sweep: tilt 0° to −80°, then pan −90° to +90° at every inspection point",
          "Full mechanical assembly modelled in Autodesk Fusion 360 with 3D-printed parts",
          "Powered by an 11.1 V 4200 mAh Li-Po pack, with a UPS module backing up the electronics",
        ],
        next: "Image capture, an AI leaf-analysis model, a monitoring display, and DHT22 / soil-moisture / BH1750 environmental sensors.",
        gallery: [
          { src: "assets/railcam/assembly.png", caption: "Full assembly on the rail (Fusion 360)" },
          { src: "assets/railcam/carriage.png", caption: "Carriage: drive, electronics deck and camera head" },
          { src: "assets/railcam/block-diagram.png", caption: "System block diagram" },
        ],
        code: `def drive(seconds):
    lgpio.gpio_write(h, PIN_EN, 0)
    speed = 200.0
    end = time.time() + seconds
    while time.time() < end:
        if speed < MOTOR_SPEED:          # acceleration ramp
            speed = min(MOTOR_SPEED, speed + 4000 / speed)
        half = 0.5 / speed
        lgpio.gpio_write(h, PIN_STEP, 1); wait(half)
        lgpio.gpio_write(h, PIN_STEP, 0); wait(half)`,
      },
    },
    {
      title: "EVE",
      category: "Robotics",
      description: "A robot built from the ground up: mechanical design, electronics and control software.",
      tags: ["Robotics", "Embedded", "C++"],
      code: "https://github.com/emtonem",
      demo: "",
    },
    {
      title: "Personal Portfolio",
      category: "Web",
      description: "This website: a responsive portfolio with dark mode, project filters and animations, hosted on GitHub Pages.",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/emtonem/emtonem.github.io",
      demo: "https://emtonem.github.io",
    },
  ],

  // Education & experience timeline (newest first)
  timeline: [
    { date: "Present", title: "BSc Robotics and Mechatronics", place: "Kazakh-British Technical University", text: "Studying mechanics, electronics, control systems and programming in Almaty, Kazakhstan." },
  ],

  // Add items like { icon: "🏆", text: "2nd place, ... (2025)" } — the box is hidden while empty
  achievements: [],
};
