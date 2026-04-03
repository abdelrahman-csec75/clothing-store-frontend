import { useContext } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { addToCart } = useContext(CartContext);

    return (
        <motion.div
            className="neon-card flex"
            style={{ flexDirection: 'column', height: '100%', cursor: 'pointer' }}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            <Link to={`/product/${product.id}`} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }}
                />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', flex: 1 }}>{product.name}</h3>
                <p style={{ color: 'var(--neon-primary)', fontWeight: 'bold', fontSize: '1.4rem', marginBottom: '1rem' }}>
                    ${product.price}
                </p>
            </Link>
            <button
                className="neon-btn"
                onClick={() => addToCart(product)}
                style={{ width: '100%' }}
            >
                {t('add_to_cart')}
            </button>
        </motion.div>
    );
};

export default ProductCard;
