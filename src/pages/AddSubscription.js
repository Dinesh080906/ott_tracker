import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/AddSubscription.module.css';

const BRAND_MAP = {
  Netflix:           { brand: 'netflix',  logo: '🎬', category: 'Video' },
  Spotify:           { brand: 'spotify',  logo: '🎵', category: 'Music' },
  'Amazon Prime':    { brand: 'prime',    logo: '📦', category: 'Video' },
  'Disney+ Hotstar': { brand: 'hotstar',  logo: '✨', category: 'Video' },
  'Apple TV+':       { brand: 'apple',    logo: '🍎', category: 'Video' },
  'YouTube Premium': { brand: 'youtube',  logo: '▶️', category: 'Video' },
  'HBO Max':         { brand: 'hbo',      logo: '🎭', category: 'Video' },
  Other:             { brand: 'other',    logo: '📺', category: 'Other' },
};

const PRESET_PLANS = Object.keys(BRAND_MAP);

// ─── FUNCTIONAL COMPONENT with useState & useEffect ─────────────────────────
function AddSubscription({ onAdd }) {
  const navigate = useNavigate();

  // Form state via useState hook
  const [planName, setPlanName]       = useState('');
  const [cost, setCost]               = useState('');
  const [expiryDate, setExpiryDate]   = useState('');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [customName, setCustomName]   = useState('');
  const [errors, setErrors]           = useState({});
  const [submitted, setSubmitted]     = useState(false);
  const [preview, setPreview]         = useState(null);

  // useEffect: update live preview whenever form fields change
  useEffect(() => {
    if (planName && cost) {
      const name = planName === 'Other' ? customName : planName;
      const brandData = BRAND_MAP[planName] || BRAND_MAP['Other'];
      setPreview({
        name: name || 'Your Plan',
        cost: parseFloat(cost) || 0,
        logo: brandData.logo,
        billingCycle,
        brand: brandData.brand,
      });
    } else {
      setPreview(null);
    }
  }, [planName, cost, billingCycle, customName]);

  // useEffect: set a default expiry date 30 days from today
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    setExpiryDate(d.toISOString().split('T')[0]);
  }, []);

  function validate() {
    const errs = {};
    const name = planName === 'Other' ? customName : planName;
    if (!name.trim()) errs.planName = 'Plan name is required';
    if (!cost || isNaN(cost) || Number(cost) <= 0) errs.cost = 'Enter a valid cost';
    if (!expiryDate) errs.expiryDate = 'Expiry date is required';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const name = planName === 'Other' ? customName : planName;
    const brandData = BRAND_MAP[planName] || BRAND_MAP['Other'];

    onAdd({
      planName:     name,
      cost:         parseFloat(cost),
      expiryDate,
      billingCycle,
      category:     brandData.category,
      logo:         brandData.logo,
      brand:        brandData.brand,
    });

    setSubmitted(true);
    setTimeout(() => navigate('/dashboard'), 1200);
  }

  if (submitted) {
    return (
      <div className={styles.successState}>
        <div className={styles.successIcon}>✓</div>
        <h2>Subscription Added!</h2>
        <p>Redirecting to dashboard…</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Add Subscription</h1>
        <p className={styles.subtitle}>Track a new OTT plan</p>
      </div>

      <div className={styles.layout}>
        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>

          <div className={styles.field}>
            <label className={styles.label}>Select Platform</label>
            <div className={styles.presetGrid}>
              {PRESET_PLANS.map(plan => (
                <button
                  key={plan}
                  type="button"
                  className={`${styles.presetBtn} ${planName === plan ? styles.selected : ''}`}
                  onClick={() => { setPlanName(plan); setErrors({}); }}
                >
                  <span>{BRAND_MAP[plan].logo}</span>
                  <span className={styles.presetLabel}>{plan === 'Other' ? 'Other' : plan.split(' ')[0]}</span>
                </button>
              ))}
            </div>
            {errors.planName && <span className={styles.error}>{errors.planName}</span>}
          </div>

          {planName === 'Other' && (
            <div className={styles.field}>
              <label className={styles.label} htmlFor="customName">Custom Name</label>
              <input
                id="customName"
                className={`${styles.input} ${errors.planName ? styles.inputError : ''}`}
                type="text"
                placeholder="e.g. Crunchyroll, Mubi…"
                value={customName}
                onChange={e => { setCustomName(e.target.value); setErrors(p => ({...p, planName: ''})); }}
              />
            </div>
          )}

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="cost">Cost (₹)</label>
              <input
                id="cost"
                className={`${styles.input} ${errors.cost ? styles.inputError : ''}`}
                type="number"
                placeholder="e.g. 649"
                min="1"
                value={cost}
                onChange={e => { setCost(e.target.value); setErrors(p => ({...p, cost: ''})); }}
              />
              {errors.cost && <span className={styles.error}>{errors.cost}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Billing Cycle</label>
              <div className={styles.toggleGroup}>
                {['monthly', 'yearly'].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    className={`${styles.toggleBtn} ${billingCycle === opt ? styles.toggleActive : ''}`}
                    onClick={() => setBillingCycle(opt)}
                  >
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="expiry">Renewal / Expiry Date</label>
            <input
              id="expiry"
              className={`${styles.input} ${errors.expiryDate ? styles.inputError : ''}`}
              type="date"
              value={expiryDate}
              onChange={e => { setExpiryDate(e.target.value); setErrors(p => ({...p, expiryDate: ''})); }}
            />
            {errors.expiryDate && <span className={styles.error}>{errors.expiryDate}</span>}
          </div>

          <button type="submit" className={styles.submitBtn}>
            Add Subscription →
          </button>
        </form>

        {/* Live Preview */}
        <div className={styles.previewPanel}>
          <p className={styles.previewLabel}>Live Preview</p>
          {preview ? (
            <div className={`${styles.previewCard} ${styles[preview.brand]}`}>
              <div className={styles.previewGlow} />
              <div className={styles.previewLogo}>{preview.logo}</div>
              <div className={styles.previewName}>{preview.name}</div>
              <div className={styles.previewCost}>
                ₹{preview.cost}
                <span>/{preview.billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
              </div>
            </div>
          ) : (
            <div className={styles.previewEmpty}>
              <span>Fill in the form to preview</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

AddSubscription.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

export default AddSubscription;
