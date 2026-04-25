import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import styles from './FoodCard.module.css';

const FoodCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={item.image} alt={item.name} className={styles.image} />
        <span className={styles.category}>{item.category}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{item.name}</h3>
          <span className={styles.price}>${item.price.toFixed(2)}</span>
        </div>
        <p className={styles.description}>{item.description}</p>
        <button className={`btn btn-primary ${styles.addBtn}`} onClick={() => addToCart(item)}>
          <Plus size={20} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
