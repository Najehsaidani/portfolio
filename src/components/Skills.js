import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Navbar from './Navbar';

const SkillBar = ({ name, percentage, icon, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ x: 10 }}
      className="skill-bar hover-card"
    >
      <div className="info">
        <p><i className={icon}></i>{name}</p>
        <p>{percentage}%</p>
      </div>
      <div className="bar">
        <motion.span 
          className={name.toLowerCase().replace(' ', '_').replace('-', '_').replace('.', '')}
          initial={{ width: 0 }}
          animate={inView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: delay + 0.5 }}
        />
      </div>
    </motion.div>
  );
};

const SkillCircle = ({ percentage, title, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      const circles = document.querySelectorAll('.circle');
      circles.forEach(elem => {
        var dots = elem.getAttribute("data-dots");
        var marked = elem.getAttribute("data-percent");
        var percent = Math.floor((dots * marked) / 100);
        var points = "";
        var rotate = 360 / dots;
        for (let i = 0; i < dots; i++) {
          points += `<div class="points" style="--i:${i}; --rot:${rotate}deg"></div>`;
        }
        elem.innerHTML = points;

        const pointsMarked = elem.querySelectorAll('.points');
        for (let i = 0; i < percent; i++) {
          pointsMarked[i].classList.add('marked');
        }
      });
    }
  }, [inView]);

  return (
    <motion.div 
      className="box hover-card"
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ y: -10 }}
    >
      <div className="circle" data-dots="60" data-percent={percentage}></div>
      <div className="text">
        <big>{percentage}%</big>
        <small>{title}</small>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <>
      <Navbar />
      <section id="skills" className="skills">
        <motion.div 
          className="main-text"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>My SKILLS</h2>
          <div className="animated">
            <span>Technical and Professional</span>
          </div>
        </motion.div>
        
        <div className="skill_main">
          <motion.div 
            className="skill-left"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Technical SKILLS</h3>
            <SkillBar name="HTML" percentage={92} icon="bx bxl-html5" delay={0.3} />
            <SkillBar name="CSS" percentage={85} icon="bx bxl-css3" delay={0.4} />
            <SkillBar name="JavaScript" percentage={75} icon="bx bxl-javascript" delay={0.5} />
            <SkillBar name="React" percentage={80} icon="bx bxl-react" delay={0.6} />
            <SkillBar name="Java" percentage={70} icon="bx bxl-java" delay={0.7} />
            <SkillBar name="Spring Boot" percentage={65} icon="bx bx-leaf" delay={0.8} />
            <SkillBar name="Angular" percentage={60} icon="bx bxl-angular" delay={0.9} />
            <SkillBar name="Python" percentage={50} icon="bx bxl-python" delay={1.0} />
            <SkillBar name="C Language" percentage={60} icon="bx bx-code" delay={1.1} />
          </motion.div>
          
          <motion.div 
            className="skill-right"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Professional SKILLS</h3>
            <div className="professenional">
              <SkillCircle percentage={80} title="Team Work" delay={0.3} />
              <SkillCircle percentage={85} title="Creativity" delay={0.4} />
              <SkillCircle percentage={90} title="Project Management" delay={0.5} />
              <SkillCircle percentage={75} title="Communication" delay={0.6} />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Skills;