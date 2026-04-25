import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // Simulate order placement
    console.log('Order Details:', {
      items: cartItems,
      total: cartTotal,
      shipping: shippingInfo,
      payment: paymentInfo
    });
    
    alert("Order placed successfully!");
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCheckout}>
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate('/menu')} className="btn btn-primary">Go to Menu</button>
      </div>
    );
  }

  return (
    <div className={styles.checkoutContainer}>
      <div className={styles.checkoutHeader}>
        <h2>Checkout</h2>
        <p>Please enter your details to complete your order.</p>
      </div>

      <div className={styles.checkoutContent}>
        <form className={styles.checkoutForm} onSubmit={handleSubmit}>
          
          <div className={styles.section}>
            <h3>Shipping Address</h3>
            <div className={styles.inputGroup}>
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" name="fullName" value={shippingInfo.fullName} onChange={handleShippingChange} required />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="address">Address</label>
              <input type="text" id="address" name="address" value={shippingInfo.address} onChange={handleShippingChange} required />
            </div>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label htmlFor="city">City</label>
                <input type="text" id="city" name="city" value={shippingInfo.city} onChange={handleShippingChange} required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="zipCode">ZIP Code</label>
                <input type="text" id="zipCode" name="zipCode" value={shippingInfo.zipCode} onChange={handleShippingChange} required />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="country">Country</label>
              <input type="text" id="country" name="country" value={shippingInfo.country} onChange={handleShippingChange} required />
            </div>
          </div>

          <div className={styles.section}>
            <h3>Payment Details</h3>
            <div className={styles.inputGroup}>
              <label htmlFor="cardNumber">Card Number</label>
              <input type="text" id="cardNumber" name="cardNumber" placeholder="XXXX XXXX XXXX XXXX" value={paymentInfo.cardNumber} onChange={handlePaymentChange} required />
            </div>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label htmlFor="expiryDate">Expiry Date</label>
                <input type="text" id="expiryDate" name="expiryDate" placeholder="MM/YY" value={paymentInfo.expiryDate} onChange={handlePaymentChange} required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="cvv">CVV</label>
                <input type="text" id="cvv" name="cvv" placeholder="123" value={paymentInfo.cvv} onChange={handlePaymentChange} required />
              </div>
            </div>
          </div>

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
            Place Order (${cartTotal.toFixed(2)})
          </button>
        </form>

        <div className={styles.orderSummary}>
          <h3>Order Summary</h3>
          <div className={styles.summaryItems}>
            {cartItems.map(item => (
              <div key={item._id} className={styles.summaryItem}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemQty}>x{item.quantity}</span>
                </div>
                <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
