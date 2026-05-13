import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/useAuth';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;