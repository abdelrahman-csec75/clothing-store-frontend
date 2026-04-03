import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
    const { t } = useTranslation();
    const featuredProducts = products.slice(0, 3);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
        >
            <section style={{ textAlign: 'center', padding: '4rem 0 6rem' }}>
                <motion.h1
                    className="neon-text"
                    style={{ fontSize: '4rem', marginBottom: '1rem' }}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                >
                    {t('hero_title')}
                </motion.h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.8 }}>
                    {t('hero_subtitle')}
                </p>
                <Link to="/shop">
                    <button className="neon-btn" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
                        {t('shop_now')}
                    </button>
                </Link>
            </section>

            <section style={{ marginBottom: '4rem' }}>
                <h2 className="Drops" style={{ fontSize: '2rem', marginBottom: '2rem', borderBottom: '2px solid var(--neon-secondary)', display: 'inline-block', paddingBottom: '0.5rem' }}>
                    {t('Featured_Drops')}
                </h2>
                <div className="product-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
