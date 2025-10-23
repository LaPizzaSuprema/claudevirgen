import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { Button } from '../ui/Button';

export const CartDrawer = () => {
  const navigate = useNavigate();
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCartStore();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice > 500 ? 0 : 100;
  const finalPrice = totalPrice + shippingCost;

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/50 z-50"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-dark/10">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-display font-bold text-dark">
                  Tu Carrito
                </h2>
                <button
                  onClick={toggleCart}
                  className="p-2 hover:bg-dark/5 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-dark/60">
                {totalItems} {totalItems === 1 ? 'artículo' : 'artículos'}
              </p>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-dark/20 mb-4" />
                  <h3 className="text-xl font-bold text-dark mb-2">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-dark/60 mb-6">
                    Agrega algunas plantas carnívoras increíbles
                  </p>
                  <Button onClick={toggleCart}>
                    Explorar Catálogo
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const price = item.product.onSale && item.product.salePrice
                      ? item.product.salePrice
                      : item.product.price;

                    return (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 bg-light p-4 rounded-xl"
                      >
                        {/* Image */}
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-dark truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-dark/60 italic mb-2">
                            {item.product.scientificName}
                          </p>

                          <div className="flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 bg-white rounded-lg px-2 py-1">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 hover:bg-primary/10 rounded transition-colors"
                              >
                                <Minus className="w-4 h-4 text-primary" />
                              </button>
                              <span className="font-semibold w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                disabled={item.quantity >= item.product.stock}
                                className="p-1 hover:bg-primary/10 rounded transition-colors disabled:opacity-30"
                              >
                                <Plus className="w-4 h-4 text-primary" />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <p className="font-bold text-primary">
                                ${price * item.quantity}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-2 hover:bg-secondary/10 rounded-lg transition-colors h-fit"
                        >
                          <Trash2 className="w-5 h-5 text-secondary" />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-dark/10 p-6 bg-light">
                {/* Summary */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-dark/60">
                    <span>Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-dark/60">
                    <span>Envío</span>
                    <span className={shippingCost === 0 ? 'text-primary font-semibold' : ''}>
                      {shippingCost === 0 ? 'GRATIS' : `$${shippingCost}`}
                    </span>
                  </div>
                  {totalPrice < 500 && (
                    <p className="text-xs text-accent">
                      Agrega ${500 - totalPrice} más para envío gratis
                    </p>
                  )}
                  <div className="flex justify-between text-xl font-bold text-dark pt-2 border-t border-dark/10">
                    <span>Total</span>
                    <span className="text-primary">${finalPrice}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  size="lg"
                  className="w-full mb-3"
                  onClick={() => {
                    toggleCart();
                    navigate('/checkout');
                  }}
                >
                  Proceder al Pago
                </Button>

                <button
                  onClick={toggleCart}
                  className="w-full text-center text-dark/60 hover:text-dark transition-colors"
                >
                  Continuar Comprando
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
