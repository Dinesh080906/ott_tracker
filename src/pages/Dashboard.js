import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import SubscriptionCard from '../components/SubscriptionCard';
import styles from '../styles/Dashboard.module.css';

function Dashboard({ subscriptions, onRemove }) {
  const total = subscriptions.reduce((sum, s) => {
    return sum + (s.billingCycle === 'yearly' ? s.cost / 12 : s.cost);
  }, 0);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Your Subscriptions</h1>
          <p className={styles.subtitle}>
            {subscriptions.length} active plan{subscriptions.length !== 1 ? 's' : ''}
            &nbsp;·&nbsp;
            ₹{total.toFixed(0)}/mo total
          </p>
        </div>
        <Link to="/add" className={styles.addBtn}>
          <span>＋</span> Add New
        </Link>
      </div>

      {subscriptions.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>◈</div>
          <h3>No subscriptions yet</h3>
          <p>Add your first OTT plan to start tracking</p>
          <Link to="/add" className={styles.addBtn}>Get Started</Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {subscriptions.map(sub => (
            <SubscriptionCard
              key={sub.id}
              id={sub.id}
              planName={sub.planName}
              cost={sub.cost}
              expiryDate={sub.expiryDate}
              category={sub.category}
              billingCycle={sub.billingCycle}
              logo={sub.logo}
              brand={sub.brand}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

Dashboard.propTypes = {
  subscriptions: PropTypes.arrayOf(
    PropTypes.shape({
      id:           PropTypes.number.isRequired,
      planName:     PropTypes.string.isRequired,
      cost:         PropTypes.number.isRequired,
      expiryDate:   PropTypes.string.isRequired,
      category:     PropTypes.string.isRequired,
      billingCycle: PropTypes.string.isRequired,
      logo:         PropTypes.string.isRequired,
      brand:        PropTypes.string.isRequired,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default Dashboard;
