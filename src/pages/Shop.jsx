import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Shop = () => {
    const { t } = useTranslation();

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="neon-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>
                {t('products')}
            </h1>

            <div className="product-grid" style={{ marginBottom: '4rem' }}>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </motion.div>
    );
};

export default Shop;
