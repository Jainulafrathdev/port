import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronDown, Code, Palette, Smartphone, Server, Download, MapPin, Calendar } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const skills = [
    { name: 'Frontend Development', icon: Code, level: 95, color: 'from-cyan-400 to-blue-500' },
    { name: 'UI/UX Design', icon: Palette, level: 90, color: 'from-pink-400 to-rose-500' },
    { name: 'Mobile Development', icon: Smartphone, level: 85, color: 'from-green-400 to-emerald-500' },
    { name: 'Backend Development', icon: Server, level: 80, color: 'from-purple-400 to-indigo-500' }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB featuring real-time inventory management',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop&crop=center',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-blue-500 via-purple-500 to-pink-500'
    },
    {
      title: 'AI-Powered Dashboard',
      description: 'Analytics dashboard with machine learning insights, real-time data visualization, and predictive analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&crop=center',
      tech: ['Next.js', 'Python', 'TensorFlow', 'D3.js'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-green-400 via-blue-500 to-purple-600'
    },
    {
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and advanced security features',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=300&fit=crop&crop=center',
      tech: ['React Native', 'Firebase', 'Biometrics API'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-orange-400 via-red-500 to-pink-500'
    },
    {
      title: 'Social Media Platform',
      description: 'Modern social networking platform with real-time messaging and content sharing capabilities',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop&crop=center',
      tech: ['React', 'Socket.io', 'PostgreSQL', 'AWS'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-cyan-400 via-blue-500 to-indigo-600'
    },
    {
      title: 'Crypto Trading Bot',
      description: 'Automated cryptocurrency trading bot with advanced algorithms and risk management systems',
      image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=500&h=300&fit=crop&crop=center',
      tech: ['Python', 'FastAPI', 'Redis', 'Docker'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-yellow-400 via-orange-500 to-red-500'
    },
    {
      title: 'Task Management Suite',
      description: 'Comprehensive project management tool with team collaboration and advanced reporting features',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop&crop=center',
      tech: ['Vue.js', 'Laravel', 'MySQL', 'WebSocket'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-teal-400 via-cyan-500 to-blue-500'
    }
  ];

  const experiences = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2022 - Present',
      location: 'San Francisco, CA',
      description: 'Lead development of scalable web applications serving 100k+ users daily. Architected microservices infrastructure and mentored junior developers.',
      achievements: ['Increased app performance by 40%', 'Led team of 8 developers', 'Deployed 15+ successful projects']
    },
    {
      role: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      location: 'New York, NY',
      description: 'Developed responsive web applications and improved user experience across multiple client projects with focus on performance optimization.',
      achievements: ['Improved user engagement by 60%', 'Reduced load times by 35%', 'Built 25+ client websites']
    },
    {
      role: 'Junior Developer',
      company: 'StartUp Ventures',
      period: '2019 - 2020',
      location: 'Austin, TX',
      description: 'Built and maintained various client projects using modern frameworks while learning industry best practices and agile methodologies.',
      achievements: ['Completed 20+ projects', 'Learned 8 new technologies', 'Contributed to open source']
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-x-hidden">
      {/* Enhanced animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x * 0.02 + '%',
            top: mousePosition.y * 0.02 + '%',
            transform: `translateY(${scrollY * 0.1}px)`
          }}
        />
        <div 
          className="absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse"
          style={{ transform: `translateY(${scrollY * -0.05}px)` }}
        />
        <div 
          className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-3xl animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-full blur-3xl animate-pulse delay-3000" />
      </div>

      {/* Enhanced Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Portfolio
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase())}
                  className="hover:text-transparent hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-400 hover:bg-clip-text transition-all duration-300 relative group py-2 px-4 rounded-lg hover:bg-white/5"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/10"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Enhanced Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-white/20 bg-black/20 backdrop-blur-xl rounded-b-2xl">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase())}
                  className="block w-full text-left px-6 py-3 hover:bg-white/10 rounded-xl transition-all duration-300 border-l-2 border-transparent hover:border-cyan-400"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative px-4">
        <div className="text-center z-10 max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto mb-8 relative group">
              <div className="w-full h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full p-1 animate-spin-slow">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <span className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">YN</span>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-2xl animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
            Jainul Afrath
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl mb-8 text-gray-300 font-light">
            Full Stack Developer
          </p>
          <p className="text-base sm:text-lg mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            Crafting digital experiences that bridge the gap between design and functionality. 
            Passionate about creating scalable solutions and beautiful interfaces that make a difference.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 px-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 font-semibold text-lg"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 border-2 border-purple-500 rounded-2xl hover:bg-purple-500/20 transition-all duration-300 backdrop-blur-sm font-semibold text-lg hover:border-cyan-400"
            >
              Get In Touch
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 font-semibold text-lg">
              <Download size={20} />
              Resume
            </button>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="#" className="p-4 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-110 border border-white/10 hover:border-cyan-400/50">
              <Github size={28} />
            </a>
            <a href="#" className="p-4 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-110 border border-white/10 hover:border-purple-400/50">
              <Linkedin size={28} />
            </a>
            <a href="#" className="p-4 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-110 border border-white/10 hover:border-pink-400/50">
              <Mail size={28} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={36} className="text-cyan-400" />
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a passionate developer  creating digital solutions 
                  that make a difference. My journey started with a curiosity about how things work on the web, 
                  and it has evolved into a career dedicated to building exceptional user experiences.
                </p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I specialize in full-stack development, with expertise in modern frameworks like React, 
                  Node.js, and cloud technologies. I believe in writing clean, maintainable code and 
                  creating interfaces that are both beautiful and functional.
                </p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <p className="text-lg text-gray-300 leading-relaxed">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                  projects, or sharing knowledge with the developer community through blogs and tutorials.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-center z-10">
                  <div className="text-8xl mb-6 animate-bounce">🚀</div>
                  <p className="text-2xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Always Learning</p>
                  <p className="text-gray-400 text-lg">Staying updated with the latest technologies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section */}
      <section id="skills" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-105 hover:shadow-2xl">
                <div className={`flex items-center justify-center w-20 h-20 bg-gradient-to-r ${skill.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <skill.icon size={36} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{skill.name}</h3>
                <div className="w-full bg-gray-700/50 rounded-full h-3 mb-3 overflow-hidden">
                  <div 
                    className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 ease-out shadow-lg`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400 font-semibold">{skill.level}% proficiency</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section */}
      <section id="projects" className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-500 group hover:scale-105 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <a 
                      href={project.liveUrl}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300"
                    >
                      <ExternalLink size={18} />
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>
                
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white">{project.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed text-sm sm:text-base">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full text-sm border border-purple-500/20 hover:border-purple-500/40 transition-colors duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveUrl}
                      className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-semibold"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm sm:text-base">Live Demo</span>
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300 font-semibold"
                    >
                      <Github size={16} />
                      <span className="text-sm sm:text-base">Code</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Experience Section */}
      <section id="experience" className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-102 hover:shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text mb-2">{exp.role}</h3>
                    <p className="text-xl text-gray-300 mb-2">{exp.company}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-400 mb-4">
                      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-6 leading-relaxed text-lg">{exp.description}</p>
                
                <div className="grid sm:grid-cols-3 gap-4">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors duration-300">
                      <p className="text-sm text-purple-300 font-semibold">✓ {achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Email</h3>
              <p className="text-gray-400 text-lg">your.email@example.com</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Linkedin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">LinkedIn</h3>
              <p className="text-gray-400 text-lg">Connect with me</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-105 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Github className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">GitHub</h3>
              <p className="text-gray-400 text-lg">Check out my code</p>
            </div>
          </div>
          
          <button className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 text-xl font-bold">
            Start a Conversation
          </button>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-12 px-4 border-t border-white/20 text-center relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <p className="text-gray-400 text-lg mb-4">
              &copy; 2024 Your Name. Built with React, Tailwind CSS, and lots of ☕
            </p>
            <p className="text-gray-500 text-sm">
              "Code is like humor. When you have to explain it, it's bad." - Cory House
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;