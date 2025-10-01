import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { Github, Linkedin, Mail, ExternalLink, Code, Palette, Server, Database, Globe, Smartphone, Menu, X, Award, Users, Coffee, Zap } from 'lucide-react';
import { mockData } from '../data/mock';

const Portfolio = () => {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeAboutCard, setActiveAboutCard] = useState(0);
  const { toast } = useToast();

  const typingTexts = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Code Architect'];

  // Typing effect
  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentFullText = typingTexts[textIndex];
      
      if (!isDeleting) {
        setCurrentText(currentFullText.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        
        if (charIndex + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(currentFullText.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        
        if (charIndex === 0) {
          setIsDeleting(false);
          setTextIndex(prev => (prev + 1) % typingTexts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon!",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const skillIcons = {
    'HTML5': <Code className="w-8 h-8" />,
    'CSS3': <Palette className="w-8 h-8" />,
    'JavaScript': <Code className="w-8 h-8" />,
    'React': <Code className="w-8 h-8" />,
    'Node.js': <Server className="w-8 h-8" />,
    'PHP': <Server className="w-8 h-8" />,
    'Python': <Code className="w-8 h-8" />,
    'SQL': <Database className="w-8 h-8" />,
    'Firebase': <Database className="w-8 h-8" />,
    'Java': <Code className="w-8 h-8" />,
    'SEO': <Globe className="w-8 h-8" />,
    'Digital Marketing': <Smartphone className="w-8 h-8" />
  };

  return (
    <div className="portfolio-container">
      {/* Header */}
      <header className="dark-header">
        <motion.div 
          className="dark-logo"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="display-medium" style={{ color: 'var(--brand-primary)' }}>MS</span>
        </motion.div>
        
        {/* Desktop Navigation */}
        <nav className="dark-nav desktop-nav">
          <a href="#about" className="dark-nav-link">About</a>
          <a href="#projects" className="dark-nav-link">Projects</a>
          <a href="#skills" className="dark-nav-link">Skills</a>
          <a href="#contact" className="dark-nav-link">Contact</a>
        </nav>

        {/* Mobile Hamburger */}
        <motion.button
          className="hamburger-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="mobile-nav"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3 }}
            >
              <a href="#about" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#projects" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Projects</a>
              <a href="#skills" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Skills</a>
              <a href="#contact" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hero-text"
          >
            <motion.h1 
              className="display-huge glowing-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.2 }}
            >
              Manjunath Shandage
            </motion.h1>
            <div className="typing-container">
              <span className="body-large typing-text">{currentText}</span>
              <span className="cursor">|</span>
            </div>
            <motion.p
              className="body-medium hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Crafting digital experiences that blend creativity with cutting-edge technology
            </motion.p>
            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Button className="btn-primary hero-button" size="lg">
                <Zap className="w-5 h-5 mr-2" />
                Let's Build Something Amazing
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <motion.div 
          className="hero-3d"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <div className="spline-container">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="dark-content-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="display-large section-title"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>
            
            <div className="about-enhanced-grid">
              {/* Main Bio Card with 3D Effect */}
              <motion.div
                className="about-main-card"
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="about-content">
                  <motion.div
                    className="about-avatar"
                    whileHover={{ scale: 1.1, rotateY: 15 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="avatar-glow"></div>
                    <div className="avatar-placeholder">
                      <Code className="w-12 h-12" />
                    </div>
                  </motion.div>
                  
                  <div className="about-text">
                    <motion.h3 
                      className="heading-1 about-name"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                      Full Stack Developer & Digital Innovator
                    </motion.h3>
                    
                    <motion.p 
                      className="body-medium about-bio"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      viewport={{ once: true }}
                    >
                      {mockData.bio}
                    </motion.p>
                    
                    <motion.div 
                      className="about-stats"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      viewport={{ once: true }}
                    >
                      <div className="stat-item">
                        <Award className="w-6 h-6" />
                        <span className="stat-number">5+</span>
                        <span className="stat-label">Years Experience</span>
                      </div>
                      <div className="stat-item">
                        <Users className="w-6 h-6" />
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Happy Clients</span>
                      </div>
                      <div className="stat-item">
                        <Coffee className="w-6 h-6" />
                        <span className="stat-number">∞</span>
                        <span className="stat-label">Cups of Coffee</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Interactive Skills Cards */}
              <motion.div
                className="about-skills-section"
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h4 className="heading-2 skills-title">Tech Arsenal</h4>
                <div className="skills-categories">
                  {[
                    { category: 'Frontend', skills: ['React', 'JavaScript', 'CSS3', 'HTML5'], icon: <Palette className="w-6 h-6" /> },
                    { category: 'Backend', skills: ['Node.js', 'Python', 'PHP', 'Java'], icon: <Server className="w-6 h-6" /> },
                    { category: 'Database', skills: ['SQL', 'Firebase', 'MongoDB'], icon: <Database className="w-6 h-6" /> },
                    { category: 'Tools', skills: ['SEO', 'Digital Marketing', 'Git'], icon: <Globe className="w-6 h-6" /> }
                  ].map((categoryData, index) => (
                    <motion.div
                      key={categoryData.category}
                      className={`skill-category ${activeAboutCard === index ? 'active' : ''}`}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      viewport={{ once: true }}
                      onMouseEnter={() => setActiveAboutCard(index)}
                    >
                      <div className="skill-category-header">
                        {categoryData.icon}
                        <h5 className="heading-3">{categoryData.category}</h5>
                      </div>
                      <div className="skill-category-items">
                        {categoryData.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill}
                            className="skill-item"
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.8 + skillIndex * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                          >
                            {skill}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* 3D Mockups Section */}
              <motion.div
                className="about-mockups"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="heading-2 mockups-title">Latest Work Showcase</h4>
                <div className="mockups-grid">
                  {[
                    { type: 'Web App', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop', title: 'Dashboard UI' },
                    { type: 'Mobile App', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop', title: 'Mobile Experience' },
                    { type: 'E-commerce', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop', title: 'Shopping Platform' }
                  ].map((mockup, index) => (
                    <motion.div
                      key={mockup.title}
                      className="mockup-card"
                      initial={{ opacity: 0, rotateY: -45 }}
                      whileInView={{ opacity: 1, rotateY: 0 }}
                      transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                      whileHover={{ scale: 1.1, rotateY: 10, z: 50 }}
                      viewport={{ once: true }}
                    >
                      <div className="mockup-image">
                        <img src={mockup.image} alt={mockup.title} />
                        <div className="mockup-overlay">
                          <ExternalLink className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="mockup-info">
                        <span className="mockup-type">{mockup.type}</span>
                        <h6 className="mockup-title">{mockup.title}</h6>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding">
        <div className="dark-content-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="display-large section-title"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Featured Projects
            </motion.h2>
            
            <motion.p 
              className="body-large section-subtitle"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Transforming ideas into digital reality through innovation and code
            </motion.p>
            
            <div className="projects-grid">
              {mockData.projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ 
                    opacity: 0, 
                    x: index % 2 === 0 ? -100 : 100,
                    y: 50 
                  }}
                  whileInView={{ 
                    opacity: 1, 
                    x: 0,
                    y: 0 
                  }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.15,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -15, 
                    scale: 1.03,
                    rotateX: 5,
                    rotateY: index % 2 === 0 ? 5 : -5
                  }}
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <Card className="project-card-content">
                    <motion.div 
                      className="project-image"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img src={project.image} alt={project.title} />
                      <div className="project-overlay">
                        <motion.div
                          className="overlay-content"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ExternalLink className="w-8 h-8" />
                        </motion.div>
                      </div>
                    </motion.div>
                    <CardHeader>
                      <CardTitle className="heading-2">{project.title}</CardTitle>
                      <CardDescription className="body-medium">{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="tech-badges">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.5 + techIndex * 0.1 }}
                            viewport={{ once: true }}
                          >
                            <Badge className="tech-badge">{tech}</Badge>
                          </motion.div>
                        ))}
                      </div>
                      <div className="project-links">
                        <Button variant="outline" size="sm" className="btn-secondary">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                        <Button size="sm" className="btn-primary">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding">
        <div className="dark-content-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="display-large section-title">Skills & Technologies</h2>
            <div className="skills-orbit">
              {mockData.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-orb"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-content">
                    {skillIcons[skill] || <Code className="w-8 h-8" />}
                    <span className="skill-name">{skill}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="dark-content-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="display-large section-title">Let's Connect</h2>
            <div className="contact-grid">
              <div className="contact-info">
                <h3 className="heading-1">Get In Touch</h3>
                <p className="body-large">Ready to bring your ideas to life? Let's discuss your next project!</p>
                <div className="social-links">
                  <motion.a
                    href="mailto:manjunath.shandage@example.com"
                    className="social-link"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <Mail className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    href="https://github.com/manjunathshandage"
                    className="social-link"
                    whileHover={{ scale: 1.2, rotate: -10 }}
                  >
                    <Github className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    href="https://linkedin.com/in/manjunathshandage"
                    className="social-link"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <Linkedin className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="glowing-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="glowing-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="glowing-input"
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="btn-primary contact-button">
                  Send Message
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <img src={selectedProject.image} alt={selectedProject.title} className="modal-image" />
                <div className="modal-info">
                  <h3 className="heading-1">{selectedProject.title}</h3>
                  <p className="body-medium">{selectedProject.fullDescription}</p>
                  <div className="modal-tech">
                    {selectedProject.technologies.map((tech, index) => (
                      <Badge key={index} className="tech-badge">{tech}</Badge>
                    ))}
                  </div>
                  <div className="modal-actions">
                    <Button className="btn-primary">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                    <Button variant="outline" className="btn-secondary">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="modal-close"
                  onClick={() => setSelectedProject(null)}
                >
                  ×
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="dark-content-container">
          <div className="footer-content">
            <p className="body-medium">© 2025 Manjunath Shandage. Crafted with passion and code.</p>
            <div className="footer-links">
              <a href="#about" className="dark-nav-link">About</a>
              <a href="#projects" className="dark-nav-link">Projects</a>
              <a href="#skills" className="dark-nav-link">Skills</a>
              <a href="#contact" className="dark-nav-link">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;