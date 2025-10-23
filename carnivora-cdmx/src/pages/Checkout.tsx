import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, User, Mail, Phone, ArrowLeft, CheckCircle } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { Button } from '../components/ui/Button';

export const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Ciudad de México',
    postalCode: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVV: ''
  });

  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice > 500 ? 0 : 100;
  const finalPrice = totalPrice + shippingCost;

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-light pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-dark mb-4">Tu carrito está vacío</h2>
          <p className="text-dark/60 mb-6">Agrega productos antes de proceder al pago</p>
          <Button onClick={() => navigate('/catalogo')}>
            Ir al Catálogo
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderComplete(true);
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-light pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="mb-6"
          >
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-dark mb-4">
            ¡Pedido Confirmado!
          </h2>
          <p className="text-dark/70 mb-6">
            Tu pedido ha sido procesado exitosamente. Recibirás un correo de confirmación con los detalles de tu compra y seguimiento del envío.
          </p>
          <div className="bg-primary/10 rounded-lg p-4 mb-6">
            <p className="text-sm text-dark/70 mb-1">Total pagado</p>
            <p className="text-3xl font-bold text-primary">${finalPrice}</p>
          </div>
          <Button onClick={() => navigate('/')} className="w-full">
            Volver al Inicio
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary font-semibold mb-8 hover:underline"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver
        </button>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-dark mb-8">
          Finalizar Compra
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Información Personal */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-2 mb-6">
                  <User className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-dark">
                    Información Personal
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="55 1234 5678"
                    />
                  </div>
                </div>
              </div>

              {/* Dirección de Envío */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-2 mb-6">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-dark">
                    Dirección de Envío
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Dirección *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="Calle y número"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        Ciudad *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        Código Postal *
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                        placeholder="03100"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Método de Pago */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-dark">
                    Método de Pago
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Número de Tarjeta *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      maxLength={19}
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">
                      Nombre en la Tarjeta *
                    </label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="JUAN PEREZ"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        Fecha de Expiración *
                      </label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        required
                        maxLength={5}
                        className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                        placeholder="MM/AA"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-dark mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        name="cardCVV"
                        value={formData.cardCVV}
                        onChange={handleChange}
                        required
                        maxLength={4}
                        className="w-full px-4 py-3 border-2 border-dark/10 rounded-lg focus:border-primary focus:outline-none"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Confirmar Pedido - ${finalPrice}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-display font-bold text-dark mb-6">
                Resumen del Pedido
              </h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => {
                  const price = item.product.onSale && item.product.salePrice
                    ? item.product.salePrice
                    : item.product.price;

                  return (
                    <div key={item.product.id} className="flex gap-4">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-dark text-sm line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-dark/60">
                          Cantidad: {item.quantity}
                        </p>
                        <p className="text-sm font-bold text-primary">
                          ${price * item.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-dark/10 pt-4 space-y-2">
                <div className="flex justify-between text-dark/70">
                  <span>Subtotal</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between text-dark/70">
                  <span>Envío</span>
                  <span className={shippingCost === 0 ? 'text-primary font-semibold' : ''}>
                    {shippingCost === 0 ? 'GRATIS' : `$${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-bold text-dark pt-2 border-t border-dark/10">
                  <span>Total</span>
                  <span className="text-primary">${finalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
