import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  
  const toggleTheme = () => {
    const bodyElement = document.body;
    bodyElement.classList.toggle('light');
    
    if (bodyElement.classList.contains('light')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.removeItem('theme');
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.body.classList.add(savedTheme);
    }
  }, []);

  // Animation variants for navbar items
  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  const getLinkClass = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="main">
        <motion.div 
          className={`icon home_1 ${getLinkClass('/')}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/"><i className='bx bx-home' id="home"></i></Link>
          <Link to="/" id="menu">Home</Link>
        </motion.div>
        
        <motion.div 
          className={`icon twt ${getLinkClass('/#about')}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/#about"><i className='bx bxs-user'></i></Link>
          <Link to="/#about" id="menu">About me</Link>
        </motion.div>
        
        <motion.div 
          className={`icon lnk ${getLinkClass('/contact')}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/contact"><i className='bx bx-envelope-open'></i></Link>
          <Link to="/contact" id="menu">Contact</Link>
        </motion.div>
        
        <motion.div 
          className={`icon git ${getLinkClass('/portfolio')}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/portfolio"><i className='bx bx-briefcase'></i></Link>
          <Link to="/portfolio" id="menu">Portfolio</Link>
        </motion.div>
        
        <motion.div 
          className={`icon yt ${getLinkClass('/skills')}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/skills"><i className='bx bx-code-alt'></i></Link>
          <Link to="/skills" id="menu">Skills</Link>
        </motion.div>
        
        <motion.div 
          className="icon yt"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.1 }}
          onClick={toggleTheme}
        >
          <i className='bx bx-moon'></i>
        </motion.div>
      </div>
      
      <style jsx>{`
        .active {
          background: linear-gradient(45deg, #0ef, #12f7ff);
          color: #12141d;
          border-radius: 100px;
        }
        
        .active a {
          color: #12141d;
        }
        
        .active i {
          color: #12141d;
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;