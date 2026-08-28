/**
 * Arnav Saini - Portfolio Data (Strictly Aligned with CV)
 */

const portfolioData = {
  personalInfo: {
    name: "Arnav Saini",
    title: "Computer Science Engineering Student",
    roles: [
      "Computer Science Engineer",
      "Full-Stack Web Developer",
      "IoT Hardware & ESP32 Builder",
      "Cybersecurity CDP Trainer",
      "Python, C & C++ Programmer"
    ],
    email: "sainiarnav2007@gmail.com",
    phone: "+91-7889200447",
    location: "Punjab, India",
    linkedin: "https://www.linkedin.com/in/arnav-saini-8a10bb364/",
    github: "https://github.com/arnav-0099",
    cgpa: "7.98",
    university: "Lovely Professional University, Phagwara, Punjab"
  },

  skills: {
    languages: ["Python", "C", "C++"],
    technologies: ["HTML", "CSS", "JavaScript"],
    tools: ["MySQL", "MongoDB", "Git", "GitHub", "VS Code"],
    softSkills: ["Problem solving", "Team collaboration", "Time management", "Adaptability"]
  },

  projects: [
    {
      id: "personal-analytics-dashboard",
      title: "Personal Analytics Dashboard",
      tagline: "Centralized Performance & Metric Visualization",
      date: "Jul 2026 - Present",
      source: "GitHub",
      github: "https://github.com/arnav-0099",
      bullets: [
        "Developed a responsive personal analytics dashboard to present important user information and performance data through a centralized interface.",
        "Engineered interactive summary, cards, charts, and data visualization components to make complex information easier to understand.",
        "Implemented dynamic data handling and interactive features using JavaScript, allowing dashboard elements to update based on user input.",
        "Created a responsive user-friendly interface using HTML and CSS that adapts effectively to different screen sizes.",
        "Used Git and GitHub for version control, maintaining project files and tracking changes throughout the development process."
      ],
      techStack: ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
      demoType: "analytics"
    },
    {
      id: "smart-energy-meter-theft-detection",
      title: "Smart Energy Meter for Theft Detection",
      tagline: "IoT Hardware & Real-Time Cloud Telemetry",
      date: "Oct 2025 - Dec 2025",
      source: "Hardware",
      github: "https://github.com/arnav-0099",
      bullets: [
        "Developed an IoT-enabled smart energy meter using ESP32 to monitor electricity consumption and collect real-time energy usage data.",
        "Integrated voltage/current sensing components with the microcontroller to measure electrical parameters and analyze variations in power consumption.",
        "Designed a theft detection mechanism that identifies abnormal or unauthorized consumption patterns based on predefined monitoring conditions.",
        "Implemented buzzer and LED-based alerts to provide immediate local indications whenever suspicious electricity usage is detected.",
        "Integrated the system with Blynk IoT to display energy-related data remotely and provide notifications for detected theft events."
      ],
      techStack: ["ESP32", "Arduino", "C/C++", "Sensors", "Blynk IoT"],
      demoType: "energymeter"
    }
  ],

  training: {
    title: "WNS CyberSmart | CDP Certification",
    credential: "Certificate",
    subtitle: "Cybersecurity Awareness & Digital Safety Training",
    date: "Jun 2026 - Jul 2026",
    bullets: [
      "Completed 5 cybersecurity modules covering Social Media Safety, Cyber Bullying, Financial Security, Public Internet and Cyber Grooming.",
      "Trained 30 students on cybersecurity awareness and responsible digital practices.",
      "Managed participant Reference IDs, completion records, and Excel-based report for CDP certification.",
      "Strengthened knowledge of online security, privacy, cyber threats, and safe internet practices."
    ]
  },

  certificates: [
    {
      title: "Data Analysis with R Programming",
      issuer: "Coursera",
      date: "Aug 2025",
      link: "https://www.coursera.org/"
    },
    {
      title: "Introduction to Network and Cloud Computing",
      issuer: "Coursera",
      date: "Sep 2024",
      link: "https://www.coursera.org/"
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Infosys",
      date: "May 2024",
      link: "https://infyspringboard.onwingspan.com/"
    }
  ],

  achievements: [
    "Regularly Practiced coding and problem – solving through programming challenges.",
    "Developed an IoT-based Smart Energy Meter for electricity theft detection.",
    "Completed WNS CyberSmart CDP training and trained 30 participants, promoting awareness of cybersecurity."
  ],

  education: [
    {
      institution: "Lovely Professional University",
      location: "Phagwara, Punjab",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      score: "CGPA: 7.98",
      period: "Aug 2025 – Present"
    },
    {
      institution: "Greenland Public School",
      location: "Dina Nagar, Punjab",
      degree: "Higher Secondary Education",
      score: "Percentage: 72%",
      period: "Apr 2024 – Mar 2025"
    },
    {
      institution: "Little Flower Convent Sr. Sec. School",
      location: "Dina Nagar, Punjab",
      degree: "Secondary Education",
      score: "Percentage: 87.20%",
      period: "Mar 2022 – Mar 2023"
    }
  ]
};

if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}
