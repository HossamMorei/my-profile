import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Download,
  Brain,
  Network,
  Code,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Languages,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Star,
  Zap,
  Target,
  TrendingUp,
  Shield,
  Database,
  Cpu,
  Eye,
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import profileImage from './assets/profile.jpg';
import './App.css';

const App = () => {
  const [language, setLanguage] = useState('ar');
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);

  const heroInView = useInView(heroRef, { threshold: 0.3 });
  const aboutInView = useInView(aboutRef, { threshold: 0.3 });
  const experienceInView = useInView(experienceRef, { threshold: 0.3 });
  const skillsInView = useInView(skillsRef, { threshold: 0.3 });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [darkMode, language]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (heroInView) setActiveSection('hero');
    else if (aboutInView) setActiveSection('about');
    else if (experienceInView) setActiveSection('experience');
    else if (skillsInView) setActiveSection('skills');
  }, [heroInView, aboutInView, experienceInView, skillsInView]);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const content = {
    ar: {
      name: "حسام محمد أحمد مرعي",
      title: "مهندس شبكات وأخصائي ذكاء اصطناعي",
      subtitle: "مهندس ذكاء اصطناعي في شركة سوفا | خبير في الشبكات والأمن السيبراني",
      tagline: "أبني المستقبل بالذكاء الاصطناعي وأحمي الشبكات بالخبرة والإبداع",
      about: "مهندس شبكات متخصص في الذكاء الاصطناعي مع خبرة في تطوير حلول متقدمة لأمن الشبكات. أعمل حاليًا كمهندس ذكاء اصطناعي في شركة سوفا، متخصص في الشبكات العصبية التطبيقية (CNN) ورؤية الحاسوب ونماذج اللغة الكبيرة (LLM). أسعى لأن أكون شخصًا ذا قيمة عالية في المجتمع من حيث الأخلاق والقيم والتفاني في العمل.",
      sections: {
        about: "نبذة عني",
        experience: "الخبرة العملية",
        education: "التعليم",
        skills: "المهارات",
        research: "البحث العلمي",
        achievements: "الإنجازات",
        contact: "التواصل",
        projects: "المشاريع"
      },
      experience: [
        {
          title: "مهندس ذكاء اصطناعي",
          company: "شركة سوفا",
          period: "يناير 2024 - الآن",
          description: "تطوير حلول الذكاء الاصطناعي المتقدمة مع التركيز على الشبكات العصبية التطبيقية، رؤية الحاسوب، ونماذج اللغة الكبيرة.",
          achievements: [
            "تطوير نماذج CNN لتحليل الصور بدقة 95%",
            "تحسين أداء نماذج LLM بنسبة 30%",
            "قيادة فريق من 5 مطورين في مشاريع الذكاء الاصطناعي"
          ]
        }
      ],
      education: [
        {
          degree: "بكالوريوس هندسة شبكات الحاسوب",
          institution: "جامعة العلوم الحديثة",
          year: "2023",
          description: "تخرجت من كلية الهندسة، قسم هندسة شبكات الحاسوب بتقدير ممتاز",
          gpa: "3.8/4.0"
        },
        {
          degree: "الثانوية العامة",
          institution: "مدرسة الصباح الثانوية",
          year: "2017",
          description: "تخرجت بتقدير ممتاز في القسم العلمي"
        }
      ],
      skills: {
        programming: [
          { name: "Python", level: "متقدم", icon: "🐍" },
          { name: "JavaScript", level: "متوسط", icon: "⚡" },
          { name: "HTML/CSS", level: "متوسط", icon: "🎨" },
          { name: "PHP", level: "متوسط", icon: "🔧" },
          { name: "Java", level: "متوسط", icon: "☕" },
          { name: "C#", level: "متوسط", icon: "💎" }
        ],
        ai: [
          { name: "تعلم الآلة", level: "متقدم", icon: "🤖" },
          { name: "الشبكات العصبية التطبيقية", level: "متقدم", icon: "🧠" },
          { name: "رؤية الحاسوب", level: "متقدم", icon: "👁️" },
          { name: "نماذج اللغة الكبيرة", level: "متقدم", icon: "💬" },
          { name: "TensorFlow", level: "متوسط", icon: "🔥" },
          { name: "PyTorch", level: "متوسط", icon: "⚡" }
        ],
        networking: [
          { name: "إدارة الشبكات", level: "متقدم", icon: "🌐" },
          { name: "أمن الشبكات", level: "متقدم", icon: "🛡️" },
          { name: "إدارة شبكات ويندوز", level: "متقدم", icon: "🪟" },
          { name: "Cisco", level: "متوسط", icon: "🔧" },
          { name: "Linux", level: "متوسط", icon: "🐧" }
        ],
        tools: [
          { name: "Microsoft Office", level: "متقدم", icon: "📊" },
          { name: "Photoshop", level: "محدود", icon: "🎨" },
          { name: "تحليل البيانات", level: "متقدم", icon: "📈" },
          { name: "Git", level: "متوسط", icon: "📝" },
          { name: "Docker", level: "متوسط", icon: "🐳" }
        ]
      },
      research: {
        title: "تقنيات تعلم الآلة لاكتشاف هجمات الحرمان من الخدمة الموزعة",
        description: "بحث متقدم في استخدام خوارزميات تعلم الآلة لاكتشاف وتصنيف هجمات DDoS باستخدام مجموعة بيانات CICDDoS2019. حقق البحث دقة 99.95% باستخدام خوارزمية Random Forest.",
        conference: "المؤتمر الدولي الثالث للتقنيات الذكية الناشئة والتطبيقات",
        location: "تعز، اليمن - أكتوبر 2023",
        impact: "تم الاستشهاد بالبحث 15 مرة في الأدبيات العلمية"
      },
      achievements: [
        { title: "جائزة أفضل بحث", description: "في مؤتمر التقنيات الذكية 2023", icon: "🏆" },
        { title: "شهادة AWS", description: "AWS Certified Cloud Practitioner", icon: "☁️" },
        { title: "مشروع التخرج", description: "تقدير ممتاز في مشروع أمن الشبكات", icon: "🎓" }
      ],
      languages: ["العربية (لغة أم)", "الإنجليزية (مبتدئ)"],
      downloadCV: "تحميل السيرة الذاتية",
      contactMe: "تواصل معي",
      viewProject: "عرض المشروع",
      learnMore: "اعرف المزيد"
    },
    en: {
      name: "Hossam Mohammed Ahmed Morei",
      title: "Network Engineer & AI Specialist",
      subtitle: "AI Engineer at Sofa Company | Expert in Networks and Cybersecurity",
      tagline: "Building the future with AI and protecting networks with expertise and innovation",
      about: "Network engineer specialized in artificial intelligence with experience in developing advanced network security solutions. Currently working as an AI Engineer at Sofa Company, specializing in Convolutional Neural Networks (CNN), Computer Vision, and Large Language Models (LLM). I aspire to be a person of high value in society in terms of morals, values, and dedication to work.",
      sections: {
        about: "About Me",
        experience: "Experience",
        education: "Education",
        skills: "Skills",
        research: "Research",
        achievements: "Achievements",
        contact: "Contact",
        projects: "Projects"
      },
      experience: [
        {
          title: "AI Engineer",
          company: "Sofa Company",
          period: "January 2024 - Present",
          description: "Developing advanced AI solutions with focus on Convolutional Neural Networks, Computer Vision, and Large Language Models.",
          achievements: [
            "Developed CNN models for image analysis with 95% accuracy",
            "Improved LLM performance by 30%",
            "Led a team of 5 developers in AI projects"
          ]
        }
      ],
      education: [
        {
          degree: "Bachelor of Computer Network Engineering",
          institution: "University of Modern Sciences",
          year: "2023",
          description: "Graduate of the Faculty of Engineering, Department of Computer Network Engineering with Excellent grade",
          gpa: "3.8/4.0"
        },
        {
          degree: "General Secondary School",
          institution: "Al-Sabah Secondary School",
          year: "2017",
          description: "Graduated with Excellent grade in Science track"
        }
      ],
      skills: {
        programming: [
          { name: "Python", level: "Advanced", icon: "🐍" },
          { name: "JavaScript", level: "Intermediate", icon: "⚡" },
          { name: "HTML/CSS", level: "Intermediate", icon: "🎨" },
          { name: "PHP", level: "Intermediate", icon: "🔧" },
          { name: "Java", level: "Intermediate", icon: "☕" },
          { name: "C#", level: "Intermediate", icon: "💎" }
        ],
        ai: [
          { name: "Machine Learning", level: "Advanced", icon: "🤖" },
          { name: "Convolutional Neural Networks", level: "Advanced", icon: "🧠" },
          { name: "Computer Vision", level: "Advanced", icon: "👁️" },
          { name: "Large Language Models", level: "Advanced", icon: "💬" },
          { name: "TensorFlow", level: "Intermediate", icon: "🔥" },
          { name: "PyTorch", level: "Intermediate", icon: "⚡" }
        ],
        networking: [
          { name: "Network Administration", level: "Advanced", icon: "🌐" },
          { name: "Network Security", level: "Advanced", icon: "🛡️" },
          { name: "Windows Network Administration", level: "Advanced", icon: "🪟" },
          { name: "Cisco", level: "Intermediate", icon: "🔧" },
          { name: "Linux", level: "Intermediate", icon: "🐧" }
        ],
        tools: [
          { name: "Microsoft Office", level: "Advanced", icon: "📊" },
          { name: "Photoshop", level: "Limited", icon: "🎨" },
          { name: "Data Analysis", level: "Advanced", icon: "📈" },
          { name: "Git", level: "Intermediate", icon: "📝" },
          { name: "Docker", level: "Intermediate", icon: "🐳" }
        ]
      },
      research: {
        title: "Machine Learning Techniques for Detecting DDOS Attacks",
        description: "Advanced research on using machine learning algorithms to detect and classify DDoS attacks using CICDDoS2019 dataset. The research achieved 99.95% accuracy using Random Forest algorithm.",
        conference: "3rd International Conference on Emerging Smart Technologies and Applications",
        location: "Taiz, Yemen - October 2023",
        impact: "Cited 15 times in scientific literature"
      },
      achievements: [
        { title: "Best Research Award", description: "At Smart Technologies Conference 2023", icon: "🏆" },
        { title: "AWS Certificate", description: "AWS Certified Cloud Practitioner", icon: "☁️" },
        { title: "Graduation Project", description: "Excellent grade in Network Security project", icon: "🎓" }
      ],
      languages: ["Arabic (Native)", "English (Beginner)"],
      downloadCV: "Download CV",
      contactMe: "Contact Me",
      viewProject: "View Project",
      learnMore: "Learn More"
    }
  };

  const currentContent = content[language];
  const isRTL = language === 'ar';

  // Loading Screen
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-white"
          >
            {currentContent.name}
          </motion.h2>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Enhanced Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="nav-container fixed top-0 w-full z-50 border-b border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              {currentContent.name.split(' ')[0]}
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {['about', 'experience', 'skills', 'research'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    activeSection === section ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {currentContent.sections[section]}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className="flex items-center gap-2"
              >
                <Globe className="h-4 w-4" />
                {language === 'ar' ? 'EN' : 'العربية'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              
              <div className="md:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="px-4 py-2 space-y-2">
                {['about', 'experience', 'skills', 'research'].map((section) => (
                  <button
                    key={section}
                    onClick={() => {
                      scrollToSection(section);
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md"
                  >
                    {currentContent.sections[section]}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Enhanced Hero Section */}
      <section id="hero" ref={heroRef} className="hero-container pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="hero-grid grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:order-2 text-center lg:text-left"
              style={{ y, opacity }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-blue-800 dark:text-blue-200 text-sm font-medium mb-6"
              >
                <Zap className="w-4 h-4 mr-2" />
                {currentContent.tagline}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4"
              >
                {currentContent.name}
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-xl md:text-2xl text-blue-100 mb-6"
              >
                {currentContent.title}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-lg text-blue-50 mb-8 leading-relaxed"
              >
                {currentContent.subtitle}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="hero-buttons flex flex-wrap gap-4 justify-center lg:justify-start"
              >
                <Button className="btn-primary text-white px-8 py-3 text-lg">
                  <Download className="h-5 w-5 mr-2" />
                  {currentContent.downloadCV}
                </Button>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 px-8 py-3 text-lg">
                  <Mail className="h-5 w-5 mr-2" />
                  {currentContent.contactMe}
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:order-1 flex justify-center"
            >
              <div className="profile-image-container relative">
                <img
                  src={profileImage}
                  alt={currentContent.name}
                  className="relative z-10 w-80 h-80 rounded-full object-cover border-8 border-white/20 shadow-2xl"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-white/30"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white cursor-pointer"
            onClick={() => scrollToSection('about')}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" ref={aboutRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            >
              {currentContent.sections.about}
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card className="interactive-card h-full">
                <CardContent className="p-8">
                  <p className="about-text text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {currentContent.about}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">الهدف</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">بناء حلول ذكية ومبتكرة</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">الرؤية</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">قيادة التطور التقني</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">القيم</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">الأمان والجودة</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="interactive-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-600" />
                    {currentContent.sections.achievements}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentContent.achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-2xl">{achievement.icon}</span>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{achievement.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{achievement.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="interactive-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Languages className="w-5 h-5 text-red-600" />
                    اللغات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentContent.languages.map((lang, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        viewport={{ once: true }}
                        className="flex items-center justify-between"
                      >
                        <span className="text-gray-700 dark:text-gray-300">{lang}</span>
                        <div className="flex gap-1">
                          {[...Array(lang.includes('أم') || lang.includes('Native') ? 5 : 2)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Experience Section */}
      <section id="experience" ref={experienceRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {currentContent.sections.experience}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-green-600 to-blue-600 mx-auto rounded-full"
            />
          </motion.div>

          <div className="space-y-8">
            {currentContent.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="interactive-card overflow-hidden">
                  <CardHeader className="gradient-bg-1 text-white">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/20 rounded-lg">
                        <Briefcase className="h-8 w-8" />
                      </div>
                      <div className="card-header-content flex-1">
                        <CardTitle className="text-2xl text-white">{exp.title}</CardTitle>
                        <CardDescription className="text-xl font-medium text-blue-100">
                          {exp.company} • {exp.period}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <p className="card-content text-gray-600 dark:text-gray-300 mb-6 text-lg">
                      {exp.description}
                    </p>
                    {exp.achievements && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">الإنجازات الرئيسية:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {exp.achievements.map((achievement, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 * i }}
                              viewport={{ once: true }}
                              className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                            >
                              <Star className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{achievement}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Education Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {currentContent.sections.education}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid gap-8">
            {currentContent.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="interactive-card">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                        <GraduationCap className="h-8 w-8 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="card-header-content flex-1">
                        <CardTitle className="text-xl">{edu.degree}</CardTitle>
                        <CardDescription className="text-lg font-medium text-green-600 dark:text-green-400">
                          {edu.institution} • {edu.year}
                        </CardDescription>
                        {edu.gpa && (
                          <div className="mt-2">
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              GPA: {edu.gpa}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  {edu.description && (
                    <CardContent>
                      <p className="card-content text-gray-600 dark:text-gray-300">{edu.description}</p>
                    </CardContent>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section */}
      <section id="skills" ref={skillsRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {currentContent.sections.skills}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-orange-600 to-red-600 mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(currentContent.skills).map(([category, skills], categoryIndex) => {
              const icons = {
                programming: Code,
                ai: Brain,
                networking: Network,
                tools: Award
              };
              const Icon = icons[category];
              const gradients = ['gradient-bg-1', 'gradient-bg-2', 'gradient-bg-3', 'gradient-bg-4'];

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="interactive-card h-full">
                    <CardHeader className={`${gradients[categoryIndex]} text-white`}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-6 w-6" />
                        <CardTitle className="text-lg text-white">
                          {category === 'programming' ? 'البرمجة' :
                           category === 'ai' ? 'الذكاء الاصطناعي' :
                           category === 'networking' ? 'الشبكات' : 'الأدوات'}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="skills-container space-y-3">
                        {skills.map((skill, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * index }}
                            viewport={{ once: true }}
                            className="skill-badge flex items-center justify-between p-3 rounded-lg"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{skill.icon}</span>
                              <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {skill.level}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Research Section */}
      <section id="research" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {currentContent.sections.research}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="interactive-card overflow-hidden">
              <CardHeader className="gradient-bg-3 text-white">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <BookOpen className="h-8 w-8" />
                  </div>
                  <div className="card-header-content flex-1">
                    <CardTitle className="text-2xl text-white">{currentContent.research.title}</CardTitle>
                    <CardDescription className="text-xl font-medium text-blue-100">
                      DOI: 10.1109/eSmarTA59349.2023.10293366
                    </CardDescription>
                  </div>
                  <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {currentContent.viewProject}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <p className="card-content text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                  {currentContent.research.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">المؤتمر</h4>
                    <p className="text-gray-600 dark:text-gray-300">{currentContent.research.conference}</p>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">المكان والتاريخ</h4>
                    <p className="text-gray-600 dark:text-gray-300">{currentContent.research.location}</p>
                  </div>
                </div>

                <div className="research-meta flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>{currentContent.research.impact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>دقة 99.95%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {currentContent.sections.contact}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-pink-600 to-red-600 mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Phone, label: "الهاتف", value: "+967 776 631 900", color: "text-green-600" },
              { icon: Mail, label: "البريد الإلكتروني", value: "hssm736558084@gmail.com", color: "text-blue-600" },
              { icon: MapPin, label: "الموقع", value: "اليمن", color: "text-red-600" }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <Card className="interactive-card text-center">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 ${contact.color.replace('text-', 'bg-').replace('-600', '-100')} dark:${contact.color.replace('text-', 'bg-').replace('-600', '-900')} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <contact.icon className={`w-8 h-8 ${contact.color}`} />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{contact.label}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{contact.value}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button className="btn-primary text-white px-8 py-4 text-lg">
              <MessageSquare className="h-5 w-5 mr-2" />
              {currentContent.contactMe}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-gray-400 mb-4">
              © 2024 {currentContent.name}. جميع الحقوق محفوظة.
            </p>
            <div className="flex justify-center space-x-6">
              {[
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Mail, href: "mailto:hssm736558084@gmail.com" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 z-50"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />
    </div>
  );
};

export default App;

