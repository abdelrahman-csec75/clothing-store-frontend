import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Moon, Sun, Globe } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { cartCount } = useContext(CartContext);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
<nav style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
    <div className="container flex justify-between items-center">
        <Link to="/">
            <motion.h1
                className="neon-text"
                style={{ fontSize: '1.5rem', margin: 0 }}
                whileHover={{ scale: 1.05 }}
            >
                {t('brand')}
            </motion.h1>
        </Link>

        <div className="flex items-center gap-4">
            <Link to="/" style={{ fontWeight: 600 }}>{t('home')}</Link>
            <Link to="/shop" style={{ fontWeight: 600 }}>{t('shop')}</Link>
            <Link to="/about" style={{ fontWeight: 600 }}>{t('about')}</Link>

            <button
                onClick={toggleLanguage}
                className="flex items-center"
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', gap: '0.5rem' }}
            >
                <Globe size={20} />
                {i18n.language.toUpperCase()}
            </button>

            <button
                onClick={toggleTheme}
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/cart" style={{ position: 'relative' }}>
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        background: 'var(--neon-accent)',
                        color: '#fff',
                        borderRadius: '50%',
                        width: '18px',
                        height: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 'bold',
                        boxShadow: '0 0 10px var(--neon-accent)'
                    }}>
                        {cartCount}
                    </span>
                )}
            </Link>
        </div>
    </div>
</nav>
    );
};

export default Navbar;
