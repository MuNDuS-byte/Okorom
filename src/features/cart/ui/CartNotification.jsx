import { useEffect, useState } from 'react';
import { CART_ADDED_EVENT } from '../model/useCart';
import styles from './CartNotification.module.css';

const CartNotification = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timerId = null;

    const handleAdded = (event) => {
      const product = event.detail;
      setToast({
        id: Date.now(),
        title: product?.header || 'Товар',
      });

      if (timerId) {
        clearTimeout(timerId);
      }
      timerId = setTimeout(() => {
        setToast(null);
      }, 3000);
    };

    window.addEventListener(CART_ADDED_EVENT, handleAdded);
    return () => {
      window.removeEventListener(CART_ADDED_EVENT, handleAdded);
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, []);

  if (!toast) return null;

  return (
    <div className={styles.Toast} role="status" aria-live="polite">
      <span className={styles.Icon}>✓</span>
      <div className={styles.Content}>
        <p className={styles.Title}>Товар добавлен в корзину</p>
        <p className={styles.ProductName}>{toast.title}</p>
      </div>
      <button
        type="button"
        className={styles.Close}
        onClick={() => setToast(null)}
        aria-label="Закрыть уведомление"
      >
        ×
      </button>
    </div>
  );
};

export default CartNotification;
