import logo from './pinata.svg';

function App() {
  return (
    <div style={styles.page}>
      <div style={styles.text}>
        <h1 style={styles.title}>Test Deployment Successful</h1>
        <p style={styles.lead}>
          This React app was built on AWS EC2, pinned with Pinata,
          and is now served from the IPFS network.
        </p>
        <p style={styles.small}>
          CIS 459 · Innovation with Blockchain Technology
        </p>
      </div>
      <img src={logo} alt="Pinata" style={styles.logo} />
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '3rem',
    padding: '3rem 2rem',
    background: '#fff',
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    color: '#16161d',
  },
  text: { maxWidth: 640 },
  title: {
    fontSize: 'clamp(2.5rem, 7vw, 5rem)',
    fontWeight: 900,
    textTransform: 'uppercase',
    lineHeight: 1,
    letterSpacing: '-0.02em',
    margin: '0 0 1.5rem',
  },
  lead: { fontSize: '1.5rem', lineHeight: 1.4, margin: '0 0 1rem' },
  small: { fontSize: '1rem', color: '#6D3AC6', fontWeight: 600 },
  logo: { width: 'clamp(180px, 25vw, 300px)', height: 'auto' },
};

export default App;
