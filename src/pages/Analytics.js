import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styles from '../styles/Analytics.module.css';

// ─── FUNCTIONAL COMPONENT with useEffect ────────────────────────────────────
function Analytics({ subscriptions }) {
  const [filter, setFilter]           = useState('all');
  const [filtered, setFiltered]       = useState([]);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [yearlyTotal, setYearlyTotal]   = useState(0);
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);

  // useEffect: filter subscriptions whenever filter or subscriptions change
  useEffect(() => {
    let result = subscriptions;
    if (filter !== 'all') {
      result = subscriptions.filter(s => s.billingCycle === filter);
    }
    setFiltered(result);
  }, [filter, subscriptions]);

  // useEffect: recalculate totals whenever filtered changes
  useEffect(() => {
    const monthly = filtered.reduce((sum, s) => {
      return sum + (s.billingCycle === 'yearly' ? s.cost / 12 : s.cost);
    }, 0);
    setMonthlyTotal(monthly);
    setYearlyTotal(monthly * 12);

    // Build category breakdown
    const catMap = {};
    filtered.forEach(s => {
      const monthlyCost = s.billingCycle === 'yearly' ? s.cost / 12 : s.cost;
      catMap[s.category] = (catMap[s.category] || 0) + monthlyCost;
    });
    const breakdown = Object.entries(catMap).map(([cat, cost]) => ({
      category: cat,
      cost,
      pct: monthly > 0 ? ((cost / monthly) * 100).toFixed(1) : 0,
    }));
    breakdown.sort((a, b) => b.cost - a.cost);
    setCategoryBreakdown(breakdown);
  }, [filtered]);

  const CAT_COLORS = {
    Video: '#c084fc',
    Music: '#1DB954',
    Other: '#6b6b80',
  };

  const maxCost = Math.max(...filtered.map(s => s.billingCycle === 'yearly' ? s.cost / 12 : s.cost), 1);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Spending Analytics</h1>
        <p className={styles.subtitle}>Understand your OTT spend</p>
      </div>

      {/* Summary Cards */}
      <div className={styles.summaryGrid}>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Monthly Spend</span>
          <div className={styles.summaryValue}>
            <span className={styles.currencySmall}>₹</span>
            {monthlyTotal.toFixed(0)}
          </div>
          <span className={styles.summaryNote}>{filtered.length} active plans</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Yearly Spend</span>
          <div className={styles.summaryValue}>
            <span className={styles.currencySmall}>₹</span>
            {yearlyTotal.toFixed(0)}
          </div>
          <span className={styles.summaryNote}>Projected annual</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Avg per Plan</span>
          <div className={styles.summaryValue}>
            <span className={styles.currencySmall}>₹</span>
            {filtered.length > 0 ? (monthlyTotal / filtered.length).toFixed(0) : 0}
          </div>
          <span className={styles.summaryNote}>Per month</span>
        </div>
      </div>

      {/* Filter */}
      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>Filter by cycle:</span>
        {['all', 'monthly', 'yearly'].map(opt => (
          <button
            key={opt}
            className={`${styles.filterBtn} ${filter === opt ? styles.filterActive : ''}`}
            onClick={() => setFilter(opt)}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>No subscriptions match this filter.</div>
      ) : (
        <div className={styles.mainGrid}>
          {/* Bar Chart */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Cost Breakdown</h2>
            <div className={styles.barChart}>
              {filtered.map(s => {
                const monthlyCost = s.billingCycle === 'yearly' ? s.cost / 12 : s.cost;
                const pct = (monthlyCost / maxCost) * 100;
                return (
                  <div key={s.id} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span className={styles.barEmoji}>{s.logo}</span>
                      <span className={styles.barName}>{s.planName}</span>
                      <span className={styles.barBadge}>{s.billingCycle}</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div
                        className={`${styles.barFill} ${styles[s.brand]}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={styles.barCost}>₹{monthlyCost.toFixed(0)}/mo</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Donut (CSS-drawn) */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>By Category</h2>
            {categoryBreakdown.map(item => (
              <div key={item.category} className={styles.catRow}>
                <div className={styles.catLeft}>
                  <div
                    className={styles.catDot}
                    style={{ background: CAT_COLORS[item.category] || '#6b6b80' }}
                  />
                  <span className={styles.catName}>{item.category}</span>
                </div>
                <div className={styles.catBar}>
                  <div
                    className={styles.catFill}
                    style={{
                      width: `${item.pct}%`,
                      background: CAT_COLORS[item.category] || '#6b6b80',
                    }}
                  />
                </div>
                <div className={styles.catRight}>
                  <span className={styles.catPct}>{item.pct}%</span>
                  <span className={styles.catCost}>₹{item.cost.toFixed(0)}</span>
                </div>
              </div>
            ))}

            {/* Upcoming Renewals */}
            <h2 className={`${styles.sectionTitle} ${styles.marginTop}`}>Upcoming Renewals</h2>
            <div className={styles.renewalList}>
              {[...filtered]
                .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))
                .slice(0, 5)
                .map(s => {
                  const days = Math.ceil((new Date(s.expiryDate) - new Date()) / 86400000);
                  return (
                    <div key={s.id} className={styles.renewalItem}>
                      <span className={styles.renewalEmoji}>{s.logo}</span>
                      <div className={styles.renewalInfo}>
                        <span className={styles.renewalName}>{s.planName}</span>
                        <span className={styles.renewalDate}>
                          {new Date(s.expiryDate).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </span>
                      </div>
                      <span className={`${styles.renewalDays} ${days <= 7 ? styles.soon : ''}`}>
                        {days < 0 ? 'Expired' : `${days}d`}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

Analytics.propTypes = {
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
};

export default Analytics;
