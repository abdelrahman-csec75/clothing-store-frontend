import { useContext } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { t } = useTranslation();
    const { cart, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
        >
            <h1 className="neon-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>
                {t('cart')}
            </h1>

            {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{t('empty_cart')}</p>
                    <Link to="/shop">
                        <button className="neon-btn">{t('shop_now')}</button>
                    </Link>
                </div>
            ) : (
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {cart.map(item => (
                            <motion.div
                                key={item.id}
                                className="neon-card flex items-center justify-between gap-4"
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                                    />
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                                        <p style={{ color: 'var(--neon-primary)', fontWeight: 'bold' }}>${item.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2" style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span style={{ width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ background: 'none', border: 'none', color: 'var(--neon-accent)', cursor: 'pointer', padding: '0.5rem' }}
                                    >
                                        <Trash2 size={24} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div style={{ flex: '1 1 300px' }}>
                        <div className="neon-card" style={{ position: 'sticky', top: '2rem', padding: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                                Order Summary
                            </h2>
                            <div className="flex justify-between" style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>
                                <span>{t('subtotal')}</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between" style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--neon-secondary)' }}>
                                <span>{t('total')}</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>

                            <button className="neon-btn" style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}>
                                {t('checkout')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default Cart;
