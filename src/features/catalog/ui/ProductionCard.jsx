import { Link } from "react-router-dom";
import { useCart } from "../../cart";
import { productPath } from "../../../shared/lib/slug";
import styles from "./ProductionCard.module.css";

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightText = (text, query) => {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, index) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={index} className={styles.Highlight}>
        {part}
      </mark>
    ) : (
      part
    )
  );
};

const ProductionCard = ({ info, query = "" }) => {
  const { add } = useCart();
  return (
    <div className={styles.ProductionCard}>
      <Link to={productPath(info.slug)} className={styles.ImageLink}>
        <div
          className={styles.Buttons}
          style={{
            backgroundImage: `url(${info.cardImg})`,
          }}
        >
          {info.filter.sale && (
            <button type="button" className={styles.SaleButton}>
              -10%
            </button>
          )}
          {info.filter.armor && (
            <button type="button" className={styles.ArmorButton}>
              Броня
            </button>
          )}
          {info.filter.press && (
            <button type="button" className={styles.PressButton}>
              Press
            </button>
          )}
        </div>
      </Link>
      <Link to={productPath(info.slug)} className={styles.HeaderLink}>
        <p className={styles.Header}>{highlightText(info.header, query)}</p>
      </Link>
      <div className={styles.Info}>
        <div className={styles.SmallInfo}>
          <p className={styles.Apion}>Вес</p>
          <p className={styles.ApionAnswer}>{info.characteristics.weight}</p>
        </div>

        <div className={styles.SmallInfo}>
          <p className={styles.Apion}>Двигатель</p>
          <p className={styles.ApionAnswer}>{info.characteristics.engine}</p>
        </div>

        <div className={styles.SmallInfo}>
          <p className={styles.Apion}>Диам. обраб.</p>
          <p className={styles.ApionAnswer}>{info.characteristics.diometer}</p>
        </div>
      </div>

      <div
        className={
          !info.filter.armor || !info.filter.press || info.filter.sale
            ? styles.Price
            : styles.PricePadding
        }
      >
        <h4>{info.price} ₽</h4>
        <p className={styles.Sale}>{info.salePrice && `${info.salePrice} ₽`}</p>
      </div>
      <button
        type="button"
        className={styles.PriceButton}
        onClick={() => add(info)}
      >
        Купить
      </button>
    </div>
  );
};

export default ProductionCard;
