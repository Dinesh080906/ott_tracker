import React from 'react';
import PropTypes from 'prop-types';
import styles from '../styles/SubscriptionCard.module.css';

// Helper: days until expiry
function daysUntil(dateStr) {
  const today = new Date();
  const expiry = new Date(dateStr);
  const diff = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  return diff;
}

function SubscriptionCard({ planName, cost, expiryDate, category, billingCycle, logo, brand, onRemove, id }) {
  const days = daysUntil(expiryDate);
  const isExpiringSoon = days <= 10 && days >= 0;
  const isExpired = days < 0;

  const monthlyCost = billingCycle === 'yearly' ? (cost / 12).toFixed(0) : cost;

  return (
    <div className={`${styles.card} ${styles[brand]}`} data-brand={brand}>
      <div className={styles.topRow}>
        <div className={styles.logoWrap}>
          <span className={styles.logoEmoji}>{logo}</span>
        </div>
        <button
          className={styles.removeBtn}
          onClick={() => onRemove(id)}
          title="Remove subscription"
          aria-label={`Remove ${planName}`}
        >
          ×
        </button>
      </div>

      <div className={styles.body}>
        <h3 className={styles.planName}>{planName}</h3>
        <span className={styles.category}>{category}</span>
      </div>

      <div className={styles.costRow}>
        <div className={styles.costMain}>
          <span className={styles.currency}>₹</span>
          <span className={styles.amount}>{cost}</span>
          <span className={styles.cycle}>/ {billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
        </div>
        {billingCycle === 'yearly' && (
          <div className={styles.monthlyNote}>≈ ₹{monthlyCost}/mo</div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={`${styles.expiryBadge} ${isExpiringSoon ? styles.soon : ''} ${isExpired ? styles.expired : ''}`}>
          {isExpired
            ? '⚠ Expired'
            : isExpiringSoon
            ? `⚡ ${days}d left`
            : `↻ ${new Date(expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}`}
        </div>
      </div>

      <div className={styles.glowBar} />
    </div>
  );
}

// ─── PropTypes Validation ────────────────────────────────────────────────────
SubscriptionCard.propTypes = {
  planName:     PropTypes.string.isRequired,
  cost:         PropTypes.number.isRequired,
  expiryDate:   PropTypes.string.isRequired,
  category:     PropTypes.string.isRequired,
  billingCycle: PropTypes.oneOf(['monthly', 'yearly']).isRequired,
  logo:         PropTypes.string.isRequired,
  brand:        PropTypes.string.isRequired,
  onRemove:     PropTypes.func.isRequired,
  id:           PropTypes.number.isRequired,
};

SubscriptionCard.defaultProps = {
  category: 'Other',
  billingCycle: 'monthly',
};

export default SubscriptionCard;
