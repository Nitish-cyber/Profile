import profileImage from './images/nitish.jpeg';

export const cvData = {
  personal: {
    name: "Nitish Kumar",
    role: "Full Stack Developer & Assistant Professor",
    email: "nitishchauhan946@gmail.com",
    phone: "8544753916",
    linkedin: "https://www.linkedin.com/in/er-nitish-kumar/",
    location: "Punjab, Phagwara / Shimla",
    photo: profileImage,
    summary: `My research interests include Full Stack Development, Machine Learning, and programming engineering 
practices. I focus on building scalable web applications, optimizing API and database performance, applying 
machine learning for real-world problem solving, and exploring deployment. `,
  },
  education: [
    {
      degree: "Ph.D. (CSE)",
      school: "Lovely Professional University, Punjab",
      date: "Pursuing",
    },
    {
      degree: "M. Tech (CSE)",
      school: "Alakh Prakash Goyal Shimla University",
      date: "June 2022",
    },
    {
      degree: "B. Tech (CSE)",
      school: "Alakh Prakash Goyal Shimla University",
      date: "June 2020",
    },
  ],
  experience: [
    {
      role: "Assistant Professor (CSE)", // Implied title based on duties
      company: "Lovely Professional University, Punjab",
      date: "July 2023 - Present",
      details: [
        "Delivered structured lectures on Full Stack Development and DSA covering front-end, back-end, databases, APIs, and deployment.",
        "Taught HTML, CSS, JS, Node.js, Express.js, React, MongoDB, PostgreSQL.",
        "Conducted hands-on coding sessions and guided students in real-time application development."
      ]
    },
    {
      role: "Assistant Professor (CSE)",
      company: "IEC University Baddi, Himachal Pradesh",
      date: "October 2022 - July 2023",
      details: [
        "Taught core subjects: Data Structures & Algorithms, Linux Fundamentals, DAA, and TOC.",
        "Provided Linux lab training (shell scripting, system navigation).",
        "Evaluated student progress through practical assessments."
      ]
    },
    {
      role: "Teaching Assistant",
      company: "Alakh Prakash Goyal Shimla University",
      date: "November 2021 - Sep 2022",
      details: [
        "Assisted in teaching core CSE subjects and conducted lab sessions.",
        "Managed academic records and designed internal assessments."
      ]
    }
  ],
  skills: {
    languages: ["Python", "JavaScript (ES6+)", "TypeScript", "C", "C++", "Java"],
    frontend: ["React.js", "HTML5/CSS3", "Tailwind CSS", "Bootstrap", "Material UI"],
    backend: ["Node.js", "Express.js", "Django", "REST APIs", "JWT/OAuth"],
    database: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
    ml: ["NumPy", "Pandas", "Scikit-Learn", "YOLO/Deep Learning", "Jupyter"],
    tools: ["Git/GitHub", "Docker", "Postman", "Linux", "VS Code"]
  },
  projects: [
    {
      title: "Billing Software",
      desc: "Developed Billing Software (Using Python &MySQL) and contact management system in python.",
      stack: ["React", "Python", "Web Dev"],
      link: "#", // Add actual link if available
      repo: "#"
    },
    {
      title: "School Management System",
      desc: "Designed backend & database modules for school operations handling student data and administration.",
      stack: ["Python", "Django", "SQL"],
      link: "#",
      repo: "#"
    },
    {
      title: "Deepfake Detection (Research)",
      desc: "DCAF-VIT: Dual-Domain Cross-Attention Fusion Vision Transformer for robust deepfake detection.",
      stack: ["Python", "Deep Learning", "Computer Vision"],
      link: "#",
      repo: "#"
    }
  ],
  publications: [
    "DCAF-VIT: A Dual-Domain Cross-Attention Fusion Vision Transformer (Under Process)",
    "Deep Tripartite Architecture for Precise MRI-Based Brain Tumor Classification (Biomedical Materials & Devices, 2025)",
    "Deepfake Detection Methods and Trends (ISAC3, 2025)",
    "Revolutionizing Crop Yield Prediction with Machine Learning (CYBERCOM, 2024)",
    "Securing IoT Devices and Data using Blockchain (ICCCNT, 2024)"
  ],
  certifications: [
    "Django Web Framework - Meta (Coursera)",
    "Oracle Cloud Infrastructure - AI Foundations Associate",
    "FDP in Full Stack Web Development - LPU",
    "Patent Filing & Grant Process Certification"
  ]
};
