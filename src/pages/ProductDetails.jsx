import { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CartContext } from '../context/CartContext';
import { products } from '../data/products';
import { ArrowLeft } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { addToCart } = useContext(CartContext);

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <h2 style={{ textAlign: 'center', marginTop: '4rem' }}>Product not found</h2>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            style={{ paddingBottom: '4rem' }}
        >
            <button
                onClick={() => navigate(-1)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    background: 'none', border: 'none', color: 'inherit',
                    cursor: 'pointer', marginBottom: '2rem', fontSize: '1.2rem'
                }}
            >
                <ArrowLeft /> Back
            </button>

            <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
                <motion.div
                    style={{ flex: '1 1 400px' }}
                    whileHover={{ scale: 1.02 }}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '100%', borderRadius: '12px',
                            boxShadow: 'var(--neon-glow)', border: '1px solid var(--neon-primary)'
                        }}
                    />
                </motion.div>

                <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h1 className="neon-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        {product.name}
                    </h1>
                    <p style={{ fontSize: '2rem', color: 'var(--neon-secondary)', fontWeight: 'bold', marginBottom: '2rem' }}>
                        ${product.price}
                    </p>
                    <p style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '3rem', opacity: 0.8 }}>
                        {product.description}
                    </p>

                    <button
                        className="neon-btn"
                        onClick={() => addToCart(product)}
                        style={{ padding: '1.2rem', fontSize: '1.2rem' }}
                    >
                        {t('add_to_cart')}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductDetails;
