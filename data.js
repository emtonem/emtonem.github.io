// ============================================================
//  EDIT THIS FILE ONLY — everything on the site comes from here.
// ============================================================

const PORTFOLIO = {
  name: "Shugyla Aimyrzakyzy",
  role: "Robotics & Mechatronics Student",
  location: "Almaty, Kazakhstan",
  university: "Kazakh-British Technical University",
  photo: "",                         // e.g. "assets/me.jpg" — leave "" to show initials
  cv: "",                            // e.g. "assets/cv.pdf" — leave "" to hide

  links: {
    GitHub: "https://github.com/emtonem",
    // Email: "mailto:you@example.com",
    // LinkedIn: "https://linkedin.com/in/...",
  },

  about: [
    "Hi, I'm Shugyla! I study Robotics and Mechatronics at Kazakh-British Technical University (KBTU) in Almaty.",
    "I like building robots from start to finish: designing the mechanism in CAD, wiring the electronics and writing the code. I'm most interested in agricultural robotics, motion control, computer vision and voice-controlled robots.",
  ],

  projects: [
    {
      title: "RailCam: Crop Inspection Robot",
      note: "Team project · 3 students",
      description: "A greenhouse robot that moves along a rail between crop rows, stops at inspection points and scans the plants with a pan-tilt camera, so no one has to walk every row.",
      points: [
        "Raspberry Pi 5 drives a NEMA 17 stepper motor through a TB6600 driver, with a smooth acceleration ramp",
        "Pan-tilt camera (IMX335 + LED) controlled with JSON commands over UART to an ESP32 board",
        "Full assembly designed in Autodesk Fusion 360, with 3D-printed parts",
        "Patrol cycle (drive, stop, scan) is working; AI leaf analysis is the next step",
      ],
      tags: ["Raspberry Pi 5", "Python", "ESP32", "Stepper motor", "Fusion 360"],
      images: [
        { src: "assets/railcam/assembly.png", caption: "Full assembly (Fusion 360)" },
        { src: "assets/railcam/carriage.png", caption: "Carriage and camera head" },
        { src: "assets/railcam/block-diagram.png", caption: "System diagram" },
      ],
      link: "https://github.com/emtonem/railcam-crop-inspection-robot",
    },
    {
      title: "EVE: Voice Assistant Robot",
      note: "Team project · in progress",
      description: "A small talking robot inspired by EVE from WALL-E. She listens, answers spoken questions in English with a robotic voice, reads ecology news, and shows her mood with glowing blue eyes.",
      points: [
        "Raspberry Pi 5 brain: a USB microphone feeds Whisper.cpp speech recognition, and a Piper voice with a custom robot filter does the speaking",
        "Answers from her own knowledge file first, falls back to a cloud AI, and saves new answers so she knows them next time",
        "Reads ecology headlines word for word from trusted RSS feeds; the AI never rewrites them",
        "WALL-E style eyes (blinking, breathing, looking around) on an ESP32-C6 colour display over UART",
        "3 servos move her arms and neck on fixed voice commands only, so the AI can never move a servo",
        "Body designed in Autodesk Fusion 360; the voice pipeline works on a laptop, and full-robot testing on the Pi is next",
      ],
      tags: ["Raspberry Pi 5", "Python", "Whisper", "Piper TTS", "ESP32-C6", "Servos", "Fusion 360"],
      images: [
        { src: "assets/eve/model.png", caption: "EVE 3D model (Fusion 360)" },
      ],
      link: "https://github.com/emtonem",
    },
    {
      title: "Line Following Robot",
      note: "Team project · 3 students",
      description: "An autonomous robot that follows a black line on a white surface, steering smoothly in real time.",
      points: [
        "ESP32 reads an Amperka Octoliner 8-channel infrared sensor array over I²C",
        "Line position from a weighted average of active sensors; keeps the last error if the line is lost",
        "PD controller (Kp = 0.24, Kd = 0.105) sets left and right motor PWM for smooth differential steering",
      ],
      tags: ["ESP32", "C++ (Arduino)", "PD control", "IR sensors", "DC motors"],
      images: [],
      link: "https://github.com/emtonem/line-following-robot",
    },
    {
      title: "Personal Portfolio",
      note: "",
      description: "This website, built with HTML, CSS and JavaScript and hosted on GitHub Pages.",
      points: [],
      tags: ["HTML", "CSS", "JavaScript"],
      images: [],
      link: "https://github.com/emtonem/emtonem.github.io",
    },
  ],

  skills: {
    "Programming": ["Python", "C / C++ (Arduino)"],
    "Control": ["PID / PD control", "Motion control & acceleration ramps"],
    "AI & Voice": ["Speech recognition (Whisper)", "Text-to-speech (Piper)", "LLM APIs"],
    "Hardware": ["Raspberry Pi", "ESP32 / Arduino", "Stepper motors & drivers", "Servos", "Displays", "UART / serial"],
    "Design & Tools": ["Autodesk Fusion 360", "3D printing", "Git & GitHub"],
  },

  education: [
    { title: "BSc Robotics and Mechatronics", place: "Kazakh-British Technical University", date: "Present" },
  ],

  // e.g. { text: "2nd place, KBTU Robotics Contest (2025)" }
  achievements: [],
};
