import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Navbar from './Navbar';

const PortfolioItem = ({ title, description, image, githubLink, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div 
      className="port-box mix Web"
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ y: -10 }}
    >
      <div className="port-image">
        <motion.img 
          src={image} 
          alt={title}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="port-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={githubLink} className="btn"><i className='bx bxl-github'></i></a>
      </div>    
    </motion.div>
  );
};

const Portfolio = () => {
  return (
    <>
      <Navbar />
      <motion.div 
        className="flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
        >
          MY PORTFOLIO
        </motion.h1>
        
        <div className="portflio-gallery">
          <PortfolioItem 
            title="Frontend developer"
            description="web Ns-Coding is a website that showcases my skills in web development, I have created this site using HTML5, CSS3 and JavaScript."
            image="./image/bg.jpeg"
            githubLink="https://github.com/Najehsaidani/ns_coding"
            delay={0.2}
          />
        </div>
      </motion.div>
    </>
  );
};

export default Portfolio;