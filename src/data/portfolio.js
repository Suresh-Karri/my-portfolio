const portfolio = {
  personal: {
    name: "Karri Suresh",
    role: "AI Engineer",
    location: "Bobbili, Andhra Pradesh",
    education: "B.Tech in Artificial Intelligence & Data Science",
    cgpa: "9.19 / 10",
    email: "sureshkarri1211@gmail.com",
    github: "https://github.com/Suresh-Karri",
    linkedin: "linkedin.com/in/suresh-karri-05b111298",
  },

  hero: {
    title: "AI Engineer",
    heading: "Karri Suresh",
    description:
      "Building intelligent software that combines Artificial Intelligence, Machine Learning, and modern web technologies to solve real-world problems.",
  },

  skills: {
    languages: [
      "Python",
      "Java",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    ai: [
      "Machine Learning",
      "Data Science",
      "OpenCV",
      "Scikit-learn",
      "TensorFlow",
      "NumPy",
      "Pandas",
      "XGBoost",
      "Qiskit",
    ],

    tools: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter",
      "Google Colab",
    ],
  },

  projects: [
  {
    id: 1,
    featured: true,
    category: "AI + Healthcare",
    title:
      "Hybrid Ensemble & Quantum ML Framework for Detection and Severity Classification of Anemia",
    description:
      "AI-powered healthcare solution using CBC data with Hybrid Ensemble Learning and Quantum Machine Learning for anemia detection and severity classification.",
    accuracy: "97%",
    technologies: [
      "Python",
      "OpenCV",
      "Scikit-learn",
      "XGBoost",
      "Qiskit",
      "Pandas",
      "NumPy"
    ],
    image: "/images/projects/anemia-banner.png",
    github: "https://github.com/Suresh-Karri/Hemoai",
    demo: "",
    overview:
        "Developed a Hybrid Ensemble and Quantum Machine Learning Framework that detects anemia and classifies its severity using CBC medical data. The project combines classical machine learning with quantum machine learning techniques to improve prediction performance.",

        features: [
        "CBC Dataset preprocessing",
        "Random Forest & XGBoost models",
        "Quantum Support Vector Classifier (QSVC)",
        "Severity Classification",
        "97% Accuracy",
        "Interactive Prediction Interface"
    ],
    stats: [
      { label: "Accuracy", value: "97%" },
      { label: "Dataset", value: "19,618" },
      { label: "Year", value: "2026" },
      { label: "Model", value: "Hybrid ML" },
    ],
    status: "Completed",
    year: "2026",
    role: "AI Engineer",
  },

  {
    id: 2,
    featured: false,
    category: "Machine Learning",
    title: "Diamond Price Prediction",
    description:
      "Regression model for predicting diamond prices.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn"
    ],
    image: "/images/projects/diamond-banner.png",
    github: "https://github.com/Suresh-Karri/Diamond_Price_Prediction",
    demo: "",
    overview:
    "Developed a machine learning regression model to accurately predict diamond prices based on attributes such as carat, cut, color, clarity, depth, and table. The project involved data preprocessing, feature engineering, exploratory data analysis, model training, and performance evaluation to provide reliable price predictions.",

    features: [
    "Exploratory Data Analysis (EDA)",
    "Data Preprocessing & Feature Engineering",
    "Regression Model Training",
    "Price Prediction with High Accuracy",
    "Model Performance Evaluation",
    "Interactive Prediction Interface"
    ],
    stats: [
      { label: "Type", value: "Regression" },
      { label: "Language", value: "Python" },
      { label: "Year", value: "2025" },
      { label: "Model", value: "ML" },
    ],
    status: "Completed",
    year: "2025",
    role: "Machine Learning Developer",
  },

  {
    id: 3,
    featured: false,
    category: "Web Application",
    title: "Rock Paper Scissors",
    description:
      "Interactive browser game using HTML, CSS and JavaScript.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    image: "/images/projects/rps-banner.png",
    github: "https://github.com/Suresh-Karri/RockPaperScissors-HTML-CSS-Js-",
    demo: "",
    overview:
    "Developed an interactive Rock Paper Scissors web application using HTML, CSS, and JavaScript. The application features real-time gameplay against a computer opponent, score tracking, responsive design, and smooth animations to provide an engaging user experience.",

    features: [
    "Interactive User Interface",
    "Random Computer Move Generation",
    "Real-Time Score Tracking",
    "Responsive Web Design",
    "Game Logic Implementation",
    "Smooth Animations & User Experience"
    ],
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Language", value: "JavaScript" },
      { label: "Year", value: "2024" },
      { label: "Type", value: "Game" },
    ],
    status: "Completed",
    year: "2024",
    role: "Frontend Developer",
  },
],
achievements: [
  {
    title: "Cognizant GenC",
    description: "Selected for the Cognizant GenC hiring program.",
    icon: "🏆",
  },
  {
    title: "Final Year Project",
    description:
      "Developed a Hybrid Ensemble & Quantum Machine Learning Framework for Anemia Detection and Severity Classification.",
    icon: "🩺",
  },
  {
    title: "B.Tech Graduate",
    description:
      "Graduated in Artificial Intelligence & Data Science with a CGPA of 9.19.",
    icon: "🎓",
  },
],
contact: {
  email: "sureshkarri1211@gmail.com",
  phone: "+91 9381356704",
  location: "Bobbili, Andhra Pradesh",
  github: "https://github.com/Suresh-Karri",
  linkedin: "https://linkedin.com/in/suresh-karri-05b111298",
},
};

export default portfolio;