import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      height: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      textAlign: 'center',
      padding: '0 2rem'
    }}>
      <h1 style={{ fontSize: '3.5rem', color: '#2c3e50', marginBottom: '1rem' }}>
        Partagez vos idées. <span style={{ color: '#007bff' }}>Simplement.</span>
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', marginBottom: '2rem' }}>
        La plateforme moderne pour rédiger, gérer et organiser vos articles en quelques clics.
      </p>
      <button 
        onClick={() => navigate('/my-articles')}
        style={{ 
          padding: '15px 30px', 
          fontSize: '1.1rem', 
          backgroundColor: '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '30px', 
          cursor: 'pointer',
          fontWeight: 'bold',
          boxShadow: '0 4px 15px rgba(0,123,255,0.3)'
        }}
      >
        Commencer à rédiger
      </button>
    </div>
  );
};

export default Home;