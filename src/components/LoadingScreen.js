import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ setLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          // Set loading to false after a short delay to allow animations to complete
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [setLoading]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.5 }
    }
  };

  const logoVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 15 
      }
    },
    pulse: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity
      }
    }
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: { 
      width: `${progress}%`,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div 
      className="loading-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="loading-content">
        <motion.div 
          className="loading-logo"
          variants={logoVariants}
          initial="initial"
          animate={["animate", "pulse"]}
        >
          <span>N</span><span>S</span>
        </motion.div>
        
        <div className="loading-text">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Najeh Saidani
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Full Stack Developer
          </motion.p>
        </div>
        
        <div className="loading-progress-container">
          <motion.div 
            className="loading-progress-bar"
            variants={progressVariants}
            initial="hidden"
            animate="visible"
          />
        </div>
        
        <motion.div 
          className="loading-percentage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {progress}%
        </motion.div>
      </div>
      
      <style jsx>{`
        .loading-screen {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #12141d, #292e33);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }
        
        .loading-content {
          text-align: center;
          color: #f5f5f5;
        }
        
        .loading-logo {
          font-size: 4rem;
          font-weight: bold;
          margin-bottom: 2rem;
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        
        .loading-logo span {
          display: inline-block;
          background: linear-gradient(45deg, #0ef, #12f7ff);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .loading-text h2 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(45deg, #0ef, #12f7ff);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .loading-text p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #b2becd;
        }
        
        .loading-progress-container {
          width: 300px;
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
          margin: 0 auto 1rem;
        }
        
        .loading-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #0ef, #12f7ff);
          border-radius: 4px;
        }
        
        .loading-percentage {
          font-size: 1rem;
          color: #0ef;
        }
        
        @media (max-width: 768px) {
          .loading-logo {
            font-size: 3rem;
          }
          
          .loading-text h2 {
            font-size: 1.5rem;
          }
          
          .loading-text p {
            font-size: 1rem;
          }
          
          .loading-progress-container {
            width: 200px;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default LoadingScreen;