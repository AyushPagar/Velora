import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardHeader}>
        <h2>Welcome, {user?.name || user?.email || 'Guest'}!</h2>
        <p>Manage your account and view your orders.</p>
      </div>

      <div className={styles.dashboardContent}>
        <div className={styles.card}>
          <h3>Profile Information</h3>
          <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
          {user?.name && <p><strong>Name:</strong> {user.name}</p>}
        </div>

        <div className={styles.card}>
          <h3>Recent Orders</h3>
          <div className={styles.emptyOrders}>
            <p>You haven't placed any orders yet.</p>
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={logout} className={`btn ${styles.logoutBtn}`}>
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
