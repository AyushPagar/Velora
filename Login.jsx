import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.aboutPage}>
      <div className="container">
        <div className="section-title">
          <h2>Our Story</h2>
          <p>Discover the passion and history behind Velora.</p>
        </div>

        <div className={styles.storySection}>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant interior" 
            />
          </div>
          <div className={styles.textContent}>
            <h3>A Legacy of Taste</h3>
            <p>
              Founded in 2010, Velora started with a simple vision: to bring people together through the universal language of food. What began as a small family kitchen has grown into a beloved culinary destination.
            </p>
            <p>
              We believe that every dish tells a story. From the crackling of fresh ingredients in the pan to the final garnish before serving, our process is a labor of love. We source locally, cook passionately, and serve joyfully.
            </p>
          </div>
        </div>

        <div className={styles.chefSection}>
          <div className={styles.textContent}>
            <h3>Meet Our Executive Chef</h3>
            <h4>Gordon Ramsey's Distant Cousin</h4>
            <p>
              With over 20 years of experience in Michelin-starred restaurants across Europe and Asia, our Head Chef brings a unique fusion of traditional techniques and modern innovation to your plate.
            </p>
            <p>
              "Cooking is not just about following recipes. It's about feeling the ingredients, understanding their harmony, and conducting them into a masterpiece." - Chef
            </p>
          </div>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80" 
              alt="Chef cooking" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
