import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddSubscription from './pages/AddSubscription';
import Analytics from './pages/Analytics';
import styles from './styles/App.module.css';

// ─── CLASS COMPONENT with Constructor ───────────────────────────────────────
class App extends Component {
  constructor(props) {
    super(props);
    // Initial state with dummy OTT subscriptions
    this.state = {
      subscriptions: [
        {
          id: 1,
          planName: 'Netflix',
          cost: 649,
          expiryDate: '2025-08-15',
          category: 'Video',
          billingCycle: 'monthly',
          logo: '🎬',
          brand: 'netflix',
        },
        {
          id: 2,
          planName: 'Spotify',
          cost: 119,
          expiryDate: '2025-07-22',
          category: 'Music',
          billingCycle: 'monthly',
          logo: '🎵',
          brand: 'spotify',
        },
        {
          id: 3,
          planName: 'Amazon Prime',
          cost: 1499,
          expiryDate: '2026-01-10',
          category: 'Video',
          billingCycle: 'yearly',
          logo: '📦',
          brand: 'prime',
        },
        {
          id: 4,
          planName: 'Disney+ Hotstar',
          cost: 899,
          expiryDate: '2025-12-01',
          category: 'Video',
          billingCycle: 'yearly',
          logo: '✨',
          brand: 'hotstar',
        },
        {
          id: 5,
          planName: 'Apple TV+',
          cost: 99,
          expiryDate: '2025-07-05',
          category: 'Video',
          billingCycle: 'monthly',
          logo: '🍎',
          brand: 'apple',
        },
        {
          id: 6,
          planName: 'YouTube Premium',
          cost: 189,
          expiryDate: '2025-08-30',
          category: 'Video',
          billingCycle: 'monthly',
          logo: '▶️',
          brand: 'youtube',
        },
      ],
    };

    // Bind handlers
    this.addSubscription = this.addSubscription.bind(this);
    this.removeSubscription = this.removeSubscription.bind(this);
  }

  addSubscription(newSub) {
    this.setState(prevState => ({
      subscriptions: [
        ...prevState.subscriptions,
        { ...newSub, id: Date.now() },
      ],
    }));
  }

  removeSubscription(id) {
    this.setState(prevState => ({
      subscriptions: prevState.subscriptions.filter(s => s.id !== id),
    }));
  }

  render() {
    const { subscriptions } = this.state;

    return (
      <Router>
        <div className={styles.appWrapper}>
          <Navbar />
          <main className={styles.main}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route
                path="/dashboard"
                element={
                  <Dashboard
                    subscriptions={subscriptions}
                    onRemove={this.removeSubscription}
                  />
                }
              />
              <Route
                path="/add"
                element={<AddSubscription onAdd={this.addSubscription} />}
              />
              <Route
                path="/analytics"
                element={<Analytics subscriptions={subscriptions} />}
              />
            </Routes>
          </main>
        </div>
      </Router>
    );
  }
}

export default App;
