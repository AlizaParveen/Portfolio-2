import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Instagram, 
  Download, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronUp, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Terminal, 
  Cpu, 
  Database, 
  Eye, 
  Code, 
  Layers, 
  CheckCircle,
  Sun,
  Moon
} from 'lucide-react';

export default function Portfolio() {
  // --- State Management ---
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});

  // --- Scroll Progress & Back To Top ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Simulate premium loading experience
    const timer = setTimeout(() => setIsLoading(false), 1800);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // --- Theme Toggle Handler ---
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // --- Form Validation ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) setFormErrors({ ...formErrors, [name]: '' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message cannot be empty';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
    } else {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  // --- Portfolio Data Arrays ---
  const skillsData = [
    { name: 'Python', category: 'Languages', icon: <Code size={18} />, level: 95 },
    { name: 'Machine Learning', category: 'Core AI', icon: <Cpu size={18} />, level: 90 },
    { name: 'Deep Learning', category: 'Core AI', icon: <Layers size={18} />, level: 85 },
    { name: 'NLP', category: 'Core AI', icon: <Terminal size={18} />, level: 80 },
    { name: 'Computer Vision (CV)', category: 'Core AI', icon: <Eye size={18} />, level: 88 },
    { name: 'Generative AI', category: 'Core AI', icon: <Cpu size={18} />, level: 85 },
    { name: 'SQL', category: 'Languages', icon: <Database size={18} />, level: 82 },
    { name: 'FastAPI', category: 'Frameworks', icon: <Code size={18} />, level: 80 },
    { name: 'Streamlit', category: 'Frameworks', icon: <Code size={18} />, level: 88 },
    { name: 'Docker', category: 'Tools', icon: <Layers size={18} />, level: 75 },
    { name: 'GitHub', category: 'Tools', icon: <Github size={18} />, level: 90 },
    { name: 'React.js & Node.js', category: 'Frameworks', icon: <Code size={18} />, level: 85 }
  ];

  const projectCategories = ['All', 'Computer Vision', 'Generative AI', 'Data Analysis'];

  const projectsData = [
    {
      title: 'Smart Traffic Management System',
      description: 'An AI-powered traffic solution processing live video feeds using ANPR and Adaptive Traffic Control Center (ATCC) optimization algorithms.',
      tech: ['Computer Vision', 'ANPR', 'Python', 'ML Algorithms'],
      category: 'Computer Vision',
      github: 'https://github.com',
      live: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'AI Resume Analyzer & Builder',
      description: 'A platform leveraging Generative AI to parse resumes, provide optimization feedback, and score candidates against job specs.',
      tech: ['Generative AI', 'NLP', 'FastAPI', 'React.js'],
      category: 'Generative AI',
      github: 'https://github.com',
      live: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'BioChamber-CCC Tracker',
      description: 'An IoT dashboard coupled with predictive analysis models to track and monitor the growth rate of plastic-eating bacteria ecosystems.',
      tech: ['Data Analysis', 'Python', 'Streamlit', 'IoT Stack'],
      category: 'Data Analysis',
      github: 'https://github.com',
      live: 'https://demo.com',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9d39d6618?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const experienceData = [
    {
      role: 'Artificial Intelligence Intern',
      company: 'Infosys Springboard',
      period: 'Aug 2025 - Oct 2025',
      location: 'Bengaluru, India (Virtual)',
      description: [
        'Developed Smart Traffic Management systems utilizing ANPR and Adaptive Traffic Control Center (ATCC) frameworks.',
        'Engineered dynamic signal optimization algorithms reducing regional crossroad congestion.',
        'Applied vision-based machine learning to real-time city camera feeds to stream actionable flow insights.'
      ]
    },
    {
      role: 'Data Analyst Intern',
      company: 'Motherson Technology Services',
      period: 'Jul 2025 - Sep 2025',
      location: 'Noida, India',
      description: [
        'Analyzed large-scale customer datasets to detect anomalies and identify commercial business trends.',
        'Created interactive, executive-facing BI dashboards for streaming real-time data visualizations.',
        'Deployed automated data cleaning workflows in Python, dropping manual processing requirements drastically.'
      ]
    }
  ];

  const educationData = [
    {
      degree: 'Bachelor of Technology — Computer Science & Artificial Intelligence',
      institution: 'IIMT College of Engineering',
      period: 'Sep 2023 - Present',
      location: 'Greater Noida, India',
      details: 'Current Third Year Student focusing on Advanced Deep Learning models, Complex Data Structures, and Software Engineering methodologies.'
    },
    {
      degree: 'Higher Secondary Education — Science Stream',
      institution: 'Delhi Public School',
      period: '2020 - 2023',
      location: 'New Delhi, India',
      details: 'Completed my Higher Secondary Education with a strong focus on Mathematics and Science, laying the foundation for my interest in AI and Data Analysis.'
    }
  ];

  const certificationsData = [
    { title: 'GenAI for Data Analysts', issuer: 'Google Cloud Platform' },
    { title: 'Career Essentials in Data Analysis', issuer: 'Microsoft & LinkedIn' },
    { title: 'Python Crash Course Professional Development', issuer: 'Tech Training Academy' }
  ];

  const achievementsData = [
    { title: 'Advanced IoT Systems Mastery Certificate', desc: 'Issued by Technoledge Eduresearch Pvt. Ltd. focusing on cross-platform microprocessor integration.' },
    { title: 'Hackathon Finalist — Mind Installers 3.0', desc: 'Developed a fully working prototype for local energy tracking optimizations under extreme time crunches.' }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  // --- Animation Variants ---
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-[#030712] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* 1. PREMIUM LOADING SCREEN */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712]"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-16 h-16 border-4 border-t-purple-500 border-r-transparent border-b-cyan-500 border-l-transparent rounded-full mb-4"
            />
            <motion.h1 
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.2em' }}
              className="text-xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent uppercase"
            >
              Initializing Portfolio Engine...
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. SCROLL PROGRESS INDICATOR */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 z-50 origin-left" style={{ scaleX }} />

      {/* 3. GLASSMORPHIC NAVIGATION BAR */}
      <nav className={`fixed top-0 w-full z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#030712]/70 border-gray-800' : 'bg-white/70 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <a href="#hero" className="text-xl font-black tracking-wider bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            ALIZA PARVEEN
          </a>
          
          {/* Desktop Nav links */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-sm">
            {['About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`transition-colors duration-200 hover:text-purple-400 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-lg border transition-all ${isDarkMode ? 'border-gray-800 bg-gray-900/50 text-yellow-400 hover:bg-gray-800' : 'border-gray-200 bg-gray-100 text-purple-600 hover:bg-gray-200'}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center space-x-4 md:hidden">
            <button onClick={toggleTheme} className="p-2 rounded-lg border">
              {isDarkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-purple-600" />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-current">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-18 left-0 w-full z-30 border-b flex flex-col p-6 space-y-4 backdrop-blur-xl ${isDarkMode ? 'bg-[#030712]/95 border-gray-800' : 'bg-white/95 border-gray-200'}`}
          >
            {['About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)} 
                className="text-lg font-medium"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-6">
        {/* Ambient Gradient Backgrounds */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-purple-500/30 bg-purple-500/10 text-purple-400 inline-block mb-6 backdrop-blur-sm">
              Available for Data & Web Development Roles
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Hi, I am <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Aliza Parveen</span>
            <br />
            <span className="text-2xl sm:text-4xl md:text-5xl font-bold opacity-80">Web Developer & Data Analyst</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`max-w-2xl mx-auto text-base sm:text-lg mb-10 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Specializing in designing advanced computer vision solutions, real-time data analytical pipelines, and complex full-stack web applications. Turning vast structural data into deployed logic.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#projects" 
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-xl hover:opacity-90 shadow-lg shadow-purple-600/20 transition-all flex items-center justify-center gap-2"
            >
              View My Work <ExternalLink size={18} />
            </a>
            <a 
              href="#contact" 
              className={`w-full sm:w-auto px-8 py-3.5 border font-medium rounded-xl transition-all flex items-center justify-center gap-2 ${isDarkMode ? 'border-gray-800 bg-gray-900/40 hover:bg-gray-800 text-white' : 'border-gray-200 bg-white hover:bg-gray-100 text-gray-900'}`}
            >
              Contact  <Mail size={18} />
            </a>
          </motion.div>

          {/* Social Icons Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center space-x-6 mt-16 text-gray-400"
          >
            <a href="https://github.com/aliza-parveen" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors"><Github size={22} /></a>
            <a href="https://linkedin.com/in/aliza-parveen" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors"><Linkedin size={22} /></a>
            <a href="mailto:alizaparveen930@gmail.com" className="hover:text-purple-400 transition-colors"><Mail size={22} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors"><Instagram size={22} /></a>
          </motion.div>
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">About Me</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-6">Bridging Abstract Mathematics & Applied Digital Solutions through Data Analytics and Web Development</h3>
            <p className={`mb-4 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Currently pursuing a B.Tech in Computer Science and Artificial Intelligence, my goal centers around operationalizing raw data arrays into intelligent production apps.
            </p>
            <p className={`mb-6 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              With internship stints spanning deep learning architectures at Infosys Springboard to structured corporate data modeling at Motherson Technology Services, I build clean pipelines and scalable web user interfaces.
            </p>
            
            {/* Animated Counter Badges */}
            <div className="grid grid-cols-3 gap-4 border-t pt-6 border-gray-800">
              <div>
                <div className="text-3xl font-extrabold text-purple-400">2+</div>
                <div className="text-xs text-gray-400 mt-1">Internships Completed</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-indigo-400">10+</div>
                <div className="text-xs text-gray-400 mt-1">Core Tech Deployed</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-cyan-400">100%</div>
                <div className="text-xs text-gray-400 mt-1">Production Driven</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
            <div className={`relative border p-8 rounded-2xl ${isDarkMode ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200'}`}>
              <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-purple-400">
                <Terminal size={18} />  Core Philosophy
              </h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <CheckCircle size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Modularity First:</strong> Code bases must be atomic, reusable, and self-documenting.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Data Integrity:</strong> An AI system is only as pristine as its sanitization algorithms.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Clean UI/UX:</strong> Complex machine data deserves comprehensive visual mapping.</span>
                </li>
              </ul>
              
              <button className="w-full mt-8 py-3 bg-gray-800/60 text-white text-sm font-semibold rounded-xl border border-gray-700 hover:bg-gray-700 transition flex items-center justify-center gap-2">
                Download Resume PDF <Download size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6. SKILLS SECTION */}
      <section id="skills" className={`py-24 ${isDarkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2"> Capabilities</h2>
            <h3 className="text-3xl font-extrabold">Technical Stack</h3>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skillsData.map((skill) => (
              <motion.div 
                key={skill.name}
                variants={fadeIn}
                whileHover={{ y: -5 }}
                className={`p-5 rounded-xl border backdrop-blur-sm transition-colors ${isDarkMode ? 'bg-gray-900/40 border-gray-800' : 'bg-white border-gray-200'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg">
                    {skill.icon}
                  </div>
                  <span className="text-xs text-gray-400 px-2 py-0.5 rounded-full border border-gray-800 bg-gray-900/20">
                    {skill.category}
                  </span>
                </div>
                <h4 className="font-bold text-base mb-2">{skill.name}</h4>
                
                {/* Visual Skill Meter */}
                <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. PROJECTS SECTION */}
      <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2"> Codebases</h2>
            <h3 className="text-3xl font-extrabold">Deployed Operations</h3>
          </div>
          
          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 p-1 rounded-xl bg-gray-900/60 border border-gray-800">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeFilter === cat ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grids */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className={`group rounded-2xl overflow-hidden border flex flex-col justify-between ${isDarkMode ? 'bg-gray-900/40 border-gray-800' : 'bg-white border-gray-200'}`}
              >
                <div>
                  <div className="relative overflow-hidden h-48 bg-gray-800">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 bg-black/60 px-3 py-1 rounded-full text-[10px] text-purple-400 font-bold backdrop-blur-md uppercase tracking-wider">
                      {project.category}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{project.title}</h4>
                    <p className={`text-sm mb-4 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-purple-500/5 text-purple-300 border border-purple-500/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-gray-800/60 pt-4 text-sm font-semibold">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                      <Github size={16} /> Repository
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-purple-400 hover:underline">
                      Live Stream <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 8. TIMELINE (EXPERIENCE & EDUCATION) */}
      <section id="experience" className={`py-24 ${isDarkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Experience Track */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="text-purple-400" size={24} />
              <h3 className="text-2xl font-extrabold">Professional Track</h3>
            </div>
            
            <div className="relative border-l border-gray-800 ml-3 space-y-12">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="relative pl-8">
                  {/* Timeline bullet indicator */}
                  <div className="absolute -left-[6px] top-1.5 w-3 h-3 bg-purple-500 rounded-full border-2 border-[#030712]" />
                  <span className="text-xs font-semibold text-purple-400 block mb-1">{exp.period}</span>
                  <h4 className="text-lg font-bold">{exp.role}</h4>
                  <h5 className="text-sm font-medium opacity-80 mb-3">{exp.company} — <span className="italic text-xs">{exp.location}</span></h5>
                  <ul className="space-y-2 text-xs text-gray-400 list-disc list-inside">
                    {exp.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education Track */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <GraduationCap className="text-cyan-400" size={24} />
              <h3 className="text-2xl font-extrabold">Academics</h3>
            </div>
            
            <div className="relative border-l border-gray-800 ml-3 space-y-12">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute -left-[6px] top-1.5 w-3 h-3 bg-cyan-400 rounded-full border-2 border-[#030712]" />
                  <span className="text-xs font-semibold text-cyan-400 block mb-1">{edu.period}</span>
                  <h4 className="text-lg font-bold">{edu.degree}</h4>
                  <h5 className="text-sm font-medium opacity-80 mb-3">{edu.institution} — <span className="italic text-xs">{edu.location}</span></h5>
                  <p className="text-xs text-gray-400 leading-relaxed">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. CERTIFICATIONS & ACHIEVEMENTS */}
      <section id="certifications" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Certifications Block */}
          <div>
            <h3 className="text-2xl font-extrabold mb-8 flex items-center gap-2">
              <Award className="text-purple-400" size={22} /> Certifications
            </h3>
            <div className="space-y-4">
              {certificationsData.map((cert) => (
                <div key={cert.title} className={`p-4 rounded-xl border flex items-center justify-between ${isDarkMode ? 'bg-gray-900/40 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <div>
                    <h4 className="font-bold text-sm">{cert.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{cert.issuer}</p>
                  </div>
                  <CheckCircle size={16} className="text-purple-400 shrink-0 ml-4" />
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Block */}
          <div>
            <h3 className="text-2xl font-extrabold mb-8 flex items-center gap-2">
              <Award className="text-cyan-400" size={22} /> Competitive Milestones
            </h3>
            <div className="space-y-4">
              {achievementsData.map((ach) => (
                <div key={ach.title} className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gray-900/40 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h4 className="font-bold text-sm text-cyan-400">{ach.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{ach.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 10. VALIDATED CONTACT SECTION */}
      <section id="contact" className={`py-24 ${isDarkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">Interconnect</h2>
            <h3 className="text-3xl font-extrabold">Get In Touch</h3>
          </div>

          <div className={`p-8 rounded-2xl border backdrop-blur-sm ${isDarkMode ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200'}`}>
            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-xl font-bold mb-2">Transmission Acknowledged</h4>
                <p className="text-sm text-gray-400">Your signal message data packet was sent parsed accurately. Expected response interval: 24h.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition ${isDarkMode ? 'bg-[#030712] border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                      placeholder="Your Name"
                    />
                    {formErrors.name && <span className="text-xs text-red-400 font-medium mt-1 block">{formErrors.name}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition ${isDarkMode ? 'bg-[#030712] border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                      placeholder="you@domain.com"
                    />
                    {formErrors.email && <span className="text-xs text-red-400 font-medium mt-1 block">{formErrors.email}</span>}
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">Message</label>
                  <textarea 
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition ${isDarkMode ? 'bg-[#030712] border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                    placeholder="Enter project specifications or query data..."
                  />
                  {formErrors.message && <span className="text-xs text-red-400 font-medium mt-1 block">{formErrors.message}</span>}
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:opacity-95 shadow-md shadow-purple-600/10 transition duration-300"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. FOOTER SYSTEM */}
      <footer className={`py-12 border-t text-sm ${isDarkMode ? 'bg-[#030712] border-gray-800 text-gray-500' : 'bg-white border-gray-200 text-gray-600'}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-bold text-base bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">Aliza Parveen</p>
            <p className="text-xs">© 2026 AI Architecture Portfolio. All calculation layers reserved.</p>
          </div>
          
          <div className="flex space-x-6 text-gray-400">
            <a href="https://github.com/aliza-parveen" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors"><Github size={18} /></a>
            <a href="https://linkedin.com/in/aliza-parveen" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors"><Linkedin size={18} /></a>
            <a href="mailto:alizaparveen930@gmail.com" className="hover:text-purple-400 transition-colors"><Mail size={18} /></a>
          </div>
        </div>
      </footer>

      {/* 12. BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 p-3 bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-500 z-50 transition cursor-pointer"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}