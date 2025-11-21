import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Navbar from './Navbar';

const ContactItem = ({ icon, title, content, link, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div 
      className="contact-item"
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="icon1">
        <i className={icon}></i>
        <span>{title}</span>
      </div>
      <p>
        <span><a href={link}>{content}</a></span>
      </p>
    </motion.div>
  );
};

const Contact = () => {
  return (
    <>
      <Navbar />
      <section className="container contact" id="contact">
        <div className="contact-container">
          <motion.div 
            className="main-title"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Contact Me</h2>
          </motion.div>
          
          <div className="contact-content-con">
            <motion.div 
              className="left-contact"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h4>Contact me here</h4>
              <div className="contact-info">
                <ContactItem 
                  icon="fas fa-map-marker-alt"
                  title="Location"
                  content="Tunisia, Bizerte"
                  link="https://maps.app.goo.gl/ukXBxVMWf7agCztT8"
                  delay={0.3}
                />
                <ContactItem 
                  icon="fas fa-envelope"
                  title="Email"
                  content="najehsaidani241@gmail.com"
                  link="mailto:najehsaidani241"
                  delay={0.4}
                />
                <ContactItem 
                  icon="fas fa-user-graduate"
                  title="Education"
                  content="Tunisia, ISET Bizerte"
                  link="https://maps.app.goo.gl/8iyAAotAnY1uwy328"
                  delay={0.5}
                />
              </div>
            </motion.div>
            
            <motion.div 
              className="right-contact"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <form action="" className="contact-form">
                <div className="input-control i-c-2">
                  <motion.input 
                    type="text" 
                    required 
                    placeholder="YOUR NAME"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    whileFocus={{ scale: 1.02 }}
                  />
                  <motion.input 
                    type="email" 
                    required 
                    placeholder="YOUR EMAIL"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>
                <motion.div 
                  className="input-control"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <input type="text" required placeholder="ENTER SUBJECT" />
                </motion.div>
                <motion.div 
                  className="input-control"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <textarea name="" id="" cols="15" rows="8" placeholder="Message Here..."></textarea>
                </motion.div>
                <motion.div 
                  className="submit-btn"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a href="#" className="main-btn">
                    <span className="btn-text">Send</span>
                    <span className="btn-icon"><i className='bx bx-send'></i></span>
                  </a>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;