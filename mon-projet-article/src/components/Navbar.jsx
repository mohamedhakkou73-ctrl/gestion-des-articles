import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/useAuth';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    backgroundColor: '#242424',
    color: 'white',
    alignItems: 'center'
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' }}>
        ArticleApp
      </Link>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Accueil</Link>
        {user ? (
          <>
            <Link to="/my-articles" style={{ color: 'white', textDecoration: 'none' }}>Mes Articles</Link>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid white', color: 'white', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Connexion</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;