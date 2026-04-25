import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Users, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>Ve<span>lora</span></h2>
          <p className={styles.tagline}>
            A culinary journey through extraordinary flavors and unforgettable moments.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}><Camera size={20} /></a>
            <a href="#" className={styles.socialIcon}><Users size={20} /></a>
            <a href="#" className={styles.socialIcon}><MessageCircle size={20} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className={styles.contact}>
          <h3>Contact Us</h3>
          <ul>
            <li><MapPin size={18} /> Dehu Pune</li>
            <li><Phone size={18} /> +1 (555) 123-4567</li>
            <li><Mail size={18} /> hello@velora.com</li>
          </ul>
        </div>

        <div className={styles.hours}>
          <h3>Opening Hours</h3>
          <ul>
            <li><span>Mon - Fri:</span> 11:00 AM - 10:00 PM</li>
            <li><span>Saturday:</span> 10:00 AM - 11:00 PM</li>
            <li><span>Sunday:</span> 10:00 AM - 9:00 PM</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Velora. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
