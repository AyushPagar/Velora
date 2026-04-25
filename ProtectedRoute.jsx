import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      <div className={`${styles.overlay} ${isCartOpen ? styles.open : ''}`} onClick={() => setIsCartOpen(false)}></div>
      
      <div className={`${styles.cartPanel} ${isCartOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className={styles.closeBtn}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.items}>
          {cartItems.length === 0 ? (
            <div className={styles.empty}>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item._id} className={styles.item}>
                <img src={item.image} alt={item.name} className={styles.itemImage} />
                <div className={styles.itemDetails}>
                  <h4>{item.name}</h4>
                  <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                  
                  <div className={styles.quantityControls}>
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item._id)} className={styles.removeBtn}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button className={`btn btn-primary ${styles.checkoutBtn}`} onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
