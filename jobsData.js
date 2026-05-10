const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    type: "Remote",
    company: "Google",
    location: "Hyderabad",
    jobType: "Full-Time",
    function: "Frontend Development",
    logo: "https://brandeps.com/icon-download/g/google-icon-vector-08.svg",
    salary: "10-15",
    description: "Build modern and responsive user interfaces using React.js.",

    responsibilities: [
      "* Develop reusable UI components",
      "* Optimize website performance",
      "* Collaborate with backend developers",
      "* Fix frontend bugs and issues"
    ],

    requirements: [
      "* Good knowledge of React.js",
      "* Understanding of JavaScript and CSS",
      "* Responsive design skills",
      "* Team collaboration skills"
    ]
  },

  {
    id: 2,
    title: "Backend Developer",
    type: "Hybrid",
    company: "Amazon",
    location: "Chandigarh",
    jobType: "Full-Time",
    function: "Backend Development",
    logo: "https://brandeps.com/logo-download/A/Amazon-logo-vector-02.svg",
    salary: "12-18",
    description: "Develop secure APIs and scalable backend services.",

    responsibilities: [
      "* Create REST APIs",
      "* Manage databases",
      "* Improve server performance",
      "* Implement authentication systems"
    ],

    requirements: [
      "* Knowledge of Node.js",
      "* Experience with MongoDB/MySQL",
      "* API development skills",
      "* Problem-solving ability"
    ]
  },

  {
    id: 3,
    title: "Product Designer",
    type: "Onsite",
    company: "Apple",
    location: "Chandigarh",
    jobType: "Part-Time",
    function: "Product Designer",
    logo: "https://brandeps.com/logo-download/A/Apple-logo-vector-02.svg",
    salary: "8-12",
    description: "Design clean and user-friendly mobile applications.",

    responsibilities: [
      "* Create UI/UX wireframes",
      "* Research user experience",
      "* Design modern interfaces",
      "* Work with developers"
    ],

    requirements: [
      "* Figma or Adobe XD knowledge",
      "* Creative thinking",
      "* UI/UX design experience",
      "* Strong communication skills"
    ]
  },

  {
    id: 4,
    title: "Full Stack Dev",
    type: "Remote",
    company: "Microsoft",
    location: "Hyderabad",
    jobType: "Full-Time",
    function: "Full Stack Development",
    logo: "https://brandeps.com/icon-download/m/microsoft-icon-vector-03.svg",
    salary: "15-20",
    description: "Develop both frontend and backend applications.",

    responsibilities: [
      "* Build frontend interfaces",
      "* Develop backend APIs",
      "* Manage databases",
      "* Deploy web applications"
    ],

    requirements: [
      "* React.js knowledge",
      "* Node.js experience",
      "* Database management",
      "* Git and deployment knowledge"
    ]
  },

  {
    id: 5,
    title: "Data Analyst",
    type: "Onsite",
    company: "IBM",
    location: "Hyderabad",
    jobType: "Contract",
    function: "Backend Development",
    logo: "https://brandeps.com/logo-download/I/IBM-logo-vector-01.svg",
    salary: "6-10",
    description: "Analyze business data and generate reports.",

    responsibilities: [
      "* Collect business data",
      "* Create dashboards",
      "* Generate reports ",
      "* Identify business trends"
    ],

    requirements: [
      "* Excel and SQL skills",
      "* Knowledge of Power BI",
      "* Analytical thinking",
      "* Communication skills"
    ]
  },

  {
    id: 7,
    title: "App Developer",
    type: "Remote",
    company: "Uber",
    location: "Delhi",
    jobType: "Freelancer",
    function: "Frontend Development",
    logo: "https://brandeps.com/logo-download/u/uber-black-logo-vector-01.svg",
    salary: "12-20",
    description: "Build scalable Android and iOS applications.",

    responsibilities: [
      "* Develop mobile apps",
      "* Fix app bugs",
      "* Optimize app performance",
      "* Integrate APIs"
    ],

    requirements: [
      "* Flutter or React Native",
      "* Firebase knowledge",
      "* Mobile UI skills",
      "* Debugging skills"
    ]
  },

  {
    id: 8,
    title: "Data Scientist",
    type: "Hybrid",
    company: "Tesla",
    location: "Delhi",
    jobType: "Full-Time",
    function: "Backend Development",
    logo: "https://brandeps.com/logo-download/t/tesla-logo-vector-01.svg",
    salary: "18-30",
    description: "Work on AI models and predictive analytics.",

    responsibilities: [
      "* Train ML models",
      "* Analyze large datasets",
      "* Build prediction systems",
      "* Improve AI algorithms"
    ],

    requirements: [
      "* Python knowledge",
      "* Machine learning basics",
      "* Pandas and NumPy",
      "* Data visualization skills"
    ]
  },

  {
    id: 9,
    title: "Cyber Security Analyst",
    type: "Hybrid",
    location: "Mumbai",
    company: "Cisco",
    jobType: "Full-Time",
    function: "Backend Development",
    logo: "https://brandeps.com/logo-download/C/Cisco-logo-vector-01.svg",
    salary: "10-18",
    description: "Protect systems from cyber threats and attacks.",

    responsibilities: [
      "* Monitor security systems",
      "* Detect cyber threats",
      "* Perform security audits",
      "* Secure company data"
    ],

    requirements: [
      "* Cybersecurity fundamentals",
      "* Network security knowledge",
      "* Ethical hacking basics",
      "* Problem-solving skills"
    ]
  },

  {
    id: 10,
    title: "Cloud Engineer",
    type: "Remote",
    location: "Mumbai",
    company: "AWS",
    jobType: "Contract",
    function: "Backend Development",
    logo: "https://brandeps.com/icon-download/a/aws-icon-vector-03.svg",
    salary: "15-25",
    description: "Manage cloud infrastructure and deployment systems.",

    responsibilities: [
      "* Deploy cloud applications",
      "* Monitor cloud services",
      "* Manage infrastructure",
      "* Optimize server resources"
    ],

    requirements: [
      "* AWS or Azure knowledge",
      "* Linux basics",
      "* DevOps understanding",
      "* CI/CD pipeline knowledge"
    ]
  },

  {
    id: 11,
    title: "Software Engineer",
    type: "Remote",
    company: "Google",
    location: "Bangalore",
    jobType: "Full-Time",
    function: "Full Stack Development",
    logo: "https://brandeps.com/icon-download/g/google-icon-vector-08.svg",
    salary: "25-45",
    description: "Build scalable cloud infrastructure and applications.",

    responsibilities: [
      "* Develop scalable systems",
      "* Write clean code",
      "* Collaborate with teams",
      "* Improve application performance"
    ],

    requirements: [
      "* DSA knowledge",
      "* React or Node.js",
      "* System design basics",
      "* Problem-solving skills"
    ]
  },

  {
    id: 12,
    title: "Product Designer",
    type: "On-Site",
    company: "Apple",
    location: "Hyderabad",
    jobType: "Full-Time",
    function: "UI/UX Design",
    logo: "https://brandeps.com/logo-download/A/Apple-logo-vector-02.svg",
    salary: "20-35",
    description: "Design intuitive interfaces for iOS applications.",

    responsibilities: [
      "* Create product designs",
      "* Improve user experience",
      "* Design app interfaces",
      "* Work with product teams"
    ],

    requirements: [
      "* Figma expertise",
      "* UI/UX understanding",
      "* Creative mindset",
      "* Portfolio of designs"
    ]
  },

  {
    id: 13,
    title: "Mobile Developer",
    type: "Hybrid",
    company: "Netflix",
    location: "Gurgaon",
    jobType: "Contract",
    function: "Mobile App Development",
    logo: "https://brandeps.com/logo-download/n/netflix-logo-vector-01.svg",
    salary: "30-50",
    description: "Optimize streaming playback engines for mobile apps.",

    responsibilities: [
      "* Develop streaming features",
      "* Optimize app performance",
      "* Fix mobile bugs",
      "* Improve user experience"
    ],

    requirements: [
      "* Android/iOS development",
      "* Performance optimization",
      "* API integration",
      "* Mobile debugging skills"
    ]
  }
];

export default jobs;