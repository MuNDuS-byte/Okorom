import { Navigate, useLocation, useParams } from 'react-router-dom';
import { useCart } from '../features/cart';
import { useProduct } from '../features/catalog';

export const RequireCartRoute = ({ children }) => {
  const { items } = useCart();

  if (!items || items.length === 0) {
    return <Navigate to="/catalog" replace />;
  }

  return children;
};

export const RequireOrderRoute = ({ children }) => {
  const { state } = useLocation();

  if (!state?.order) {
    return <Navigate to="/catalog" replace />;
  }

  return children;
};

export const RequireProductRoute = ({ children }) => {
  const { slug } = useParams();
  const product = useProduct(slug);

  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  return children;
};
