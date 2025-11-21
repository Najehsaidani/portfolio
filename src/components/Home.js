import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Navbar from './Navbar';

const AnimatedText = ({ text, delay = 0 }) => {
  const letters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      style={{ display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index}>
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.h1>
  );
};

const FadeInSection = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const scrollPosition = useScrollAnimation();
  const controls = useAnimation();

  useEffect(() => {
    // Add any additional effects here
  }, []);

  useEffect(() => {
    if (scrollPosition > 100) {
      controls.start({ opacity: 1, y: 0 });
    } else {
      controls.start({ opacity: 0, y: 20 });
    }
  }, [scrollPosition, controls]);

  return (
    <>
      <Navbar />
      <section className="information" id="information">
        <div id="info">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h1>
              Hi, I'm <span>Najeh Saidani</span>
            </h1>
          </motion.div>
          
          <motion.div
            className="animated"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3>Full Stack Developer</h3>
          </motion.div>
          
          <FadeInSection delay={0.7}>
            <p>Chase your dreams, embrace the challenges, and code your way to success – every line of code you write is a step closer to turning your vision into reality.</p>
          </FadeInSection>
          
          <FadeInSection delay={0.9}>
            <div className="about">
              <motion.a 
                href="https://www.facebook.com/najeh.saidani.507" 
                className="btn"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className='bx bxl-facebook'></i>
              </motion.a>
              <motion.a 
                href="https://github.com/Najehsaidani" 
                className="btn"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className='bx bxl-github'></i>
              </motion.a>
              <motion.a 
                href="https://www.instagram.com/najeh_saidanii/?igsh=MXFiN2dva2N0cXYyaA%3D%3D" 
                className="btn"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className='bx bxl-instagram'></i>
              </motion.a>
            </div>
          </FadeInSection>
        </div>
        
        <motion.div
          id="box-image"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 15,
            duration: 1,
            delay: 0.3
          }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="image">
            <img src="./image/ns-removebg-preview.png" alt="Najeh Saidani" />
          </div>
        </motion.div>
      </section>
      
      <section className="main_container" id="about">
        <FadeInSection>
          <h1>About me</h1>
        </FadeInSection>
        
        <div className="kio">
          <FadeInSection delay={0.2}>
            <div className="introImage">
              <img src="./image/ns.jpg" alt="A picture of me." />
              <span id="circle"></span>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={0.4}>
            <ul>
              <li>
                <span>Full name:</span> Najeh Saidani.
              </li>
              <li>
                <span>Date of birth:</span> 27st of october 2003.
              </li>
              <li>
                <span>Country of origin:</span> Tunisia. 
              </li>
              <li>
                <span>Current country of residence:</span> Tunisia.
              </li>
              <li>
                <span>Current education level:</span> 1st year of university.
              </li>
              <li>
                <span>Spoken languages:</span> English (Intermediate), French (Below average), Arabic (Native).
              </li>
            </ul>
          </FadeInSection>
        </div>
        
        <FadeInSection delay={0.6}>
          <div className="introText">
            <p>
              Greetings, I'm Najeh Saidani, a dedicated and skilled full stack developer currently studying in Tunis.
              My expertise lies in crafting compelling user interfaces and robust backend systems, utilizing my proficiency in frontend and backend technologies. 
              Proficient in using tools like PowerPoint and Word, I bring a unique blend of technical skills and creativity to my work. My passion for coding extends beyond functionality, as I take pleasure in seamlessly integrating design elements into my code. I am not only adept at creating visually appealing interfaces but also harnessing the power of artificial intelligence to enhance user experiences. As a full stack developer, I thrive on the dynamic nature of web development and continuously seek innovative solutions. Eager to contribute to cutting-edge projects, 
              I am committed to pushing the boundaries of technological excellence through my coding and design capabilities.                       
            </p>
          </div>
        </FadeInSection>
      </section>
    </>
  );
};

export default Home;