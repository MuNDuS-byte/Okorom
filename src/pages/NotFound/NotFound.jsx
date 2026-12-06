import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.NotFound}>
      <div className="wrapper">
        <div className={styles.Card}>
          <span className={styles.Code}>404</span>
          <h1>Страница не найдена</h1>
          <p>
            Запрашиваемая страница не существует или была перемещена.
          </p>
          <div className={styles.Actions}>
            <Link to="/" className={styles.PrimaryButton}>
              На главную
            </Link>
            <Link to="/catalog" className={styles.SecondaryButton}>
              В каталог
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
