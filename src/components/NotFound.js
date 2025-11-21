import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="not-found-container">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="not-found-content"
        >
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 10,
              delay: 0.2
            }}
            className="gradient-text"
          >
            404
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Page Not Found
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Oops! The page you're looking for doesn't exist.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Link to="/" className="animated-button">
              Go Back Home
            </Link>
          </motion.div>
        </motion.div>
        
        <style jsx>{`
          .not-found-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: linear-gradient(135deg, #12141d, #292e33);
            padding: 20px;
          }
          
          .not-found-content {
            text-align: center;
            max-width: 600px;
            padding: 40px;
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.37);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .not-found-content h1 {
            font-size: 8rem;
            margin: 0 0 20px;
            background: linear-gradient(45deg, #0ef, #12f7ff);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          
          .not-found-content h2 {
            font-size: 2.5rem;
            margin: 0 0 20px;
            color: #f5f5f5;
          }
          
          .not-found-content p {
            font-size: 1.2rem;
            margin: 0 0 30px;
            color: #b2becd;
          }
          
          .animated-button {
            display: inline-block;
            padding: 15px 30px;
            background: linear-gradient(45deg, #0ef, #12f7ff);
            color: #12141d;
            font-size: 1rem;
            font-weight: 600;
            border-radius: 50px;
            text-decoration: none;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(14, 239, 255, 0.4);
          }
          
          .animated-button:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 25px rgba(14, 239, 255, 0.6);
          }
          
          @media (max-width: 768px) {
            .not-found-content h1 {
              font-size: 6rem;
            }
            
            .not-found-content h2 {
              font-size: 2rem;
            }
            
            .not-found-content p {
              font-size: 1rem;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default NotFound;