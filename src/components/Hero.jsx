import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { personalInfo, typingSkills } from '../data/portfolioData';

const Hero = () => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentSkill = typingSkills[index];
    
    const timer = setTimeout(() => {
      if (isDeleting) {
        setText(currentSkill.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setIndex((index + 1) % typingSkills.length);
        }
      } else {
        setText(currentSkill.substring(0, text.length + 1));
        if (text.length === currentSkill.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }
    }, isDeleting ? 100 : 150);

    return () => clearTimeout(timer);
  }, [text, index, isDeleting]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark via-dark to-primary-dark text-white pt-16">
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
          {personalInfo.name.split(' ').map((word, i) => 
            word === 'Christian' ? <span key={i} className="text-yellow-400">{word} </span> : word + ' '
          )}
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4">{personalInfo.title}</h2>
        
        <div className="text-lg md:text-xl mb-6">
          I build with: <span className="text-yellow-400 font-bold">{text}</span>
          <span className="animate-pulse">|</span>
        </div>
        
        <p className="text-gray-300 mb-8">{personalInfo.location} | {personalInfo.phone} | {personalInfo.email}</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a href="#projects" className="bg-primary hover:bg-primary-dark px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-1">
            View Projects
          </a>
          <a href="#contact" className="border-2 border-white hover:bg-white hover:text-dark px-8 py-3 rounded-lg font-semibold transition-all duration-300">
            Contact Me
          </a>
        </div>
        
        <div className="flex gap-6 justify-center">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" 
             className="text-2xl hover:text-yellow-400 transition-colors duration-300">
            <FaGithub />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
             className="text-2xl hover:text-yellow-400 transition-colors duration-300">
            <FaLinkedin />
          </a>
          <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer"
             className="text-2xl hover:text-yellow-400 transition-colors duration-300">
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;