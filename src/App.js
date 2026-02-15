import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        minHeight: '100vh', margin: 0,
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        color: '#333'
      }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Hello, Hyperdrive!</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.7 }}>React 16 + CRA 4 - Legacy class components (Node 14)</p>
          <button
            onClick={() => this.setState(s => ({ count: s.count + 1 }))}
            style={{
              marginTop: '2rem', padding: '0.75rem 2rem',
              fontSize: '1.1rem', border: '2px solid #333', borderRadius: '2rem',
              background: 'rgba(255,255,255,0.5)', color: '#333',
              cursor: 'pointer'
            }}
          >
            Count: {this.state.count}
          </button>
          <div style={{
            marginTop: '2rem', padding: '0.5rem 1.5rem',
            background: 'rgba(0,0,0,0.1)', borderRadius: '2rem',
            fontSize: '0.9rem', display: 'inline-block'
          }}>
            Deployed via Hyperdrive (Node 14)
          </div>
        </div>
      </div>
    );
  }
}

export default App;
